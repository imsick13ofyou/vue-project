<script setup>
import { ref } from "vue";

const isDark = ref(false);

function toggleTheme() {
  isDark.value = !isDark.value;
}
</script>

<template>
  <div
    id="theme-preview"
    class="theme-preview"
    :class="{ 'theme-dark': isDark }"
  >
    <p class="theme-label" aria-live="polite">
      {{ isDark ? "Тёмная тема" : "Светлая тема" }}
    </p>
    <p>Оформление меняется только в этом блоке.</p>
  </div>
  <button type="button" aria-controls="theme-preview" @click="toggleTheme">
    {{ isDark ? "Включить светлую тему" : "Включить тёмную тему" }}
  </button>
</template>

<style scoped>
.theme-preview {
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 16px;
  background: var(--background);
  color: var(--text);
}
.theme-dark {
  background: var(--text);
  color: var(--green-light);
}
p {
  margin: 0;
  line-height: 1.5;
}
.theme-label {
  font-weight: 650;
  font-size: 1.125rem;
  margin-bottom: 4px;
}
</style>
