<script setup>
import { computed, ref } from "vue";

const itemName = ref("");
const itemInput = ref(null);
const items = ref([]);
const itemCount = computed(() => items.value.length);
let nextId = 1;

function addItem() {
  if (!itemName.value) return;

  items.value.push({ id: nextId++, name: itemName.value });
  itemName.value = "";
  itemInput.value.focus();
}

function removeItem(id) {
  items.value = items.value.filter((item) => item.id !== id);
  itemInput.value.focus();
}
</script>

<template>
  <form @submit.prevent="addItem">
    <label for="shopping-item">Что купить</label>
    <div class="shopping-form">
      <input
        id="shopping-item"
        ref="itemInput"
        v-model.trim="itemName"
        type="text"
      />
      <button type="submit" :disabled="!itemName">Добавить</button>
    </div>
  </form>
  <p class="help-text" role="status">Позиций: {{ itemCount }}</p>
  <p v-if="itemCount === 0" class="help-text">Список пуст</p>
  <ul v-else class="exercise-list" role="list" aria-label="Покупки">
    <li v-for="item in items" :key="item.id">
      <span>{{ item.name }}</span>
      <button
        class="secondary"
        type="button"
        :aria-label="`Удалить: ${item.name}`"
        @click="removeItem(item.id)"
      >
        Удалить
      </button>
    </li>
  </ul>
</template>

<style scoped>
.shopping-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px;
}
@media (max-width: 430px) {
  .shopping-form {
    grid-template-columns: 1fr;
  }
}
</style>
