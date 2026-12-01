<script setup>
import { ref } from 'vue'

const isDark = ref(false)

function toggleTheme() {
  isDark.value = !isDark.value
}
</script>

<template>
  <div class="theme-preview" :class="{ 'theme-light': !isDark, 'theme-dark': isDark }">
    <span class="theme-label">{{ isDark ? 'Тёмный режим' : 'Светлый режим' }}</span>
    <h3>Один блок — два настроения</h3>
    <p>Интерфейс может меняться вместе с данными. Нажмите кнопку, чтобы переключить оформление этого блока.</p>
  </div>
  <button type="button" :aria-pressed="isDark" @click="toggleTheme">{{ isDark ? 'Включить светлый режим' : 'Включить тёмный режим' }}</button>
</template>

<style scoped>
.theme-preview { padding: 22px; border: 1px solid; border-radius: 12px; margin-bottom: 20px; }
.theme-light { background: #f5f8f6; color: #23342e; border-color: #dce5df; }
.theme-dark { background: #23342e; color: #f1f7f3; border-color: #23342e; }
.theme-label { font-size: .72rem; color: #496555; }
.theme-dark .theme-label { color: #9cdbb9; }
h3 { font-size: 1.16rem; line-height: 1.4; margin: 13px 0 10px; }
p { margin: 0; font-size: .85rem; line-height: 1.7; }
button { align-self: flex-start; }
</style>
