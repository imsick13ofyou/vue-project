<script setup>
import { computed, ref } from "vue";
import GreetingCard from "./components/GreetingCard.vue";
import CounterButton from "./components/CounterButton.vue";
import InfoBox from "./components/InfoBox.vue";
import TodoItem from "./components/TodoItem.vue";
import { useLocalStorage } from "./composables/useLocalStorage.js";

const people = [
  { id: 1, name: "Анна", age: 22, role: "Дизайнер" },
  { id: 2, name: "Михаил", age: 25, role: "Разработчик" },
  { id: 3, name: "Софья" },
];
const apples = ref(0);
const pears = ref(0);
const total = computed(() => apples.value + pears.value);

function isTodoList(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (todo) =>
        todo &&
        Number.isSafeInteger(todo.id) &&
        typeof todo.title === "string" &&
        todo.title.trim() !== "" &&
        typeof todo.done === "boolean",
    ) &&
    new Set(value.map((todo) => todo.id)).size === value.length
  );
}

const { state: todos, storageError } = useLocalStorage(
  "vue-session-3-todos",
  [],
  isTodoList,
);
const todoTitle = ref("");
const todoInput = ref(null);
const remaining = computed(
  () => todos.value.filter((todo) => !todo.done).length,
);
let nextTodoId = Date.now();

function addTodo() {
  if (!todoTitle.value) return;

  while (todos.value.some((todo) => todo.id === nextTodoId)) nextTodoId++;
  todos.value.push({ id: nextTodoId++, title: todoTitle.value, done: false });
  todoTitle.value = "";
  todoInput.value.focus();
}

function toggleTodo(id) {
  const todo = todos.value.find((todo) => todo.id === id);
  if (todo) todo.done = !todo.done;
}

function removeTodo(id) {
  todos.value = todos.value.filter((todo) => todo.id !== id);
  todoInput.value.focus();
}

function clearCompleted() {
  todos.value = todos.value.filter((todo) => !todo.done);
  todoInput.value.focus();
}
</script>

<template>
  <a class="skip-link" href="#exercises">Перейти к упражнениям</a>
  <main>
    <header class="intro" aria-labelledby="page-title">
      <div class="wrap intro-layout">
        <div>
          <h1 id="page-title">Занятие 3 по Vue.js</h1>
        </div>
        <nav class="lesson-nav" aria-label="Содержание занятия">
          <ol>
            <li><a href="#greeting-title">Карточка приветствия</a></li>
            <li><a href="#counter-title">Счётчик с событием</a></li>
            <li><a href="#slots-title">Блок со слотами</a></li>
            <li><a href="#todo-title">Список задач из компонентов</a></li>
          </ol>
        </nav>
      </div>
    </header>

    <div id="exercises" class="wrap exercises" tabindex="-1">
      <section class="exercise" aria-labelledby="greeting-title">
        <h2 id="greeting-title" tabindex="-1">Карточка приветствия</h2>
        <div class="exercise-demo greeting-cards">
          <GreetingCard
            v-for="{ id, ...person } in people"
            :key="id"
            v-bind="person"
          />
        </div>
      </section>
      <section class="exercise" aria-labelledby="counter-title">
        <h2 id="counter-title" tabindex="-1">Счётчик с событием</h2>
        <div class="exercise-demo">
          <div class="counter-buttons">
            <CounterButton label="Яблоки" @change="apples = $event" />
            <CounterButton label="Груши" :step="5" @change="pears = $event" />
          </div>
          <p class="counter-total" role="status">Всего фруктов: {{ total }}</p>
        </div>
      </section>
      <section class="exercise" aria-labelledby="slots-title">
        <h2 id="slots-title" tabindex="-1">Блок со слотами</h2>
        <div class="exercise-demo info-boxes">
          <InfoBox>Этот блок использует стандартный заголовок.</InfoBox>
          <InfoBox>
            <template #header>Темы занятия</template>
            Передача данных через свойства и отправка событий родителю.
          </InfoBox>
          <InfoBox>
            <template #header>Практика со слотами</template>
            Передайте заголовок, основной текст и примечание в один компонент.
            <template #footer
              >Примечание появится только при заполненном нижнем
              слоте.</template
            >
          </InfoBox>
        </div>
      </section>
      <section class="exercise" aria-labelledby="todo-title">
        <h2 id="todo-title" tabindex="-1">Список задач из компонентов</h2>
        <div class="exercise-demo">
          <form @submit.prevent="addTodo">
            <label for="todo-input">Новая задача</label>
            <div class="todo-form">
              <input
                id="todo-input"
                ref="todoInput"
                v-model.trim="todoTitle"
                type="text"
              />
              <button type="submit" :disabled="!todoTitle">Добавить</button>
            </div>
          </form>
          <p v-if="storageError" class="help-text storage-error" role="status">
            Не удалось прочитать или сохранить задачи в этом браузере.
          </p>
          <div class="todo-summary">
            <p class="help-text" role="status">Осталось: {{ remaining }}</p>
            <button
              v-if="remaining < todos.length"
              type="button"
              class="secondary"
              @click="clearCompleted"
            >
              Очистить выполненные
            </button>
          </div>
          <ul
            v-if="todos.length"
            class="exercise-list"
            role="list"
            aria-label="Задачи"
          >
            <TodoItem
              v-for="todo in todos"
              :key="todo.id"
              :todo="todo"
              @toggle="toggleTodo"
              @remove="removeTodo"
            />
          </ul>
          <p v-else class="help-text">Список задач пуст.</p>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.wrap {
  width: min(1120px, calc(100% - 64px));
  margin-inline: auto;
}
.intro {
  background: #e4f2e9;
  border-bottom: 1px solid var(--border);
}
.intro-layout,
.exercise {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 6fr);
  gap: clamp(32px, 6vw, 88px);
}
.intro-layout {
  padding-block: 48px;
  align-items: start;
}
h1,
h2 {
  margin: 0;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
h1 {
  font-size: 3.5rem;
  line-height: 1.05;
  max-width: 16ch;
}
h2 {
  font-size: 1.75rem;
  line-height: 1.18;
  scroll-margin-top: 24px;
}
.intro p {
  max-width: 42ch;
  margin: 14px 0 0;
  color: var(--muted);
  line-height: 1.6;
}
.lesson-nav ol {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 32px;
  padding-inline-start: 1.4em;
  margin: 0;
}
.lesson-nav li {
  padding-inline-start: 5px;
}
.lesson-nav li::marker {
  color: var(--green);
  font-variant-numeric: tabular-nums;
}
.lesson-nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 0.9375rem;
  line-height: 1.45;
}
.exercises {
  padding-bottom: 32px;
}
.exercise {
  align-items: center;
  padding-block: 36px;
  border-bottom: 1px solid var(--border);
}
.exercise-demo {
  min-width: 0;
}
.exercise:last-child {
  border-bottom: 0;
}
.greeting-cards,
.counter-buttons,
.info-boxes {
  display: grid;
  gap: 12px;
}
.greeting-cards {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr));
}
.counter-buttons {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
}
.counter-total {
  margin: 12px 0 0;
  color: var(--green);
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}
.todo-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px;
}
.todo-summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: 12px;
}
.todo-summary p {
  margin: 0;
}
.storage-error {
  color: var(--red);
}
@media (max-width: 760px) {
  .wrap {
    width: min(100% - 40px, 600px);
  }
  .intro-layout,
  .exercise {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .intro-layout,
  .exercise {
    padding-block: 28px;
  }
  h1 {
    font-size: 2.5rem;
  }
  h2 {
    font-size: 1.5rem;
  }
}
@media (max-width: 430px) {
  .todo-form {
    grid-template-columns: 1fr;
  }
  .lesson-nav ol {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
</style>
