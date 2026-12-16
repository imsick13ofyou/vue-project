<script setup>
defineProps({ todo: { type: Object, required: true } });
const emit = defineEmits(["toggle", "remove"]);
</script>

<template>
  <li>
    <label class="todo-label">
      <input
        type="checkbox"
        :checked="todo.done"
        @change="emit('toggle', todo.id)"
      />
      <span :class="{ done: todo.done }">{{ todo.title }}</span>
    </label>
    <button
      type="button"
      class="secondary"
      :aria-label="`Удалить задачу: ${todo.title}`"
      @click="emit('remove', todo.id)"
    >
      Удалить
    </button>
  </li>
</template>

<style scoped>
.todo-label {
  display: flex;
  flex: 1 1 8rem;
  align-items: center;
  gap: 10px;
  min-width: 0;
  min-height: 44px;
  margin: 0;
  cursor: pointer;
}
input {
  flex: 0 0 18px;
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: var(--green);
  cursor: pointer;
}
.done {
  color: var(--muted);
  text-decoration: line-through;
}
</style>
