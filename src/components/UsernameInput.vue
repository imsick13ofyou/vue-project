<script setup>
import { ref } from 'vue'

const username = ref('')
</script>

<template>
  <div class="username-field">
    <label for="registration-name">Имя пользователя</label>
    <input id="registration-name" v-model="username" type="text" placeholder="Введите имя" autocomplete="off" aria-describedby="registration-help character-count">
    <div class="input-details">
      <p id="registration-help" class="help-text">Для регистрации — от 4 символов.</p>
      <p id="character-count" class="character-count" :class="{ 'is-long': username.length >= 12 }">Символов: {{ username.length }}</p>
    </div>
  </div>
  <p class="greeting" aria-live="polite">{{ username ? `Привет, ${username}!` : 'Как к вам обращаться?' }}</p>
  <button type="button" :disabled="username.length < 4">Регистрация</button>
  <p class="help-text">Учебная форма: данные никуда не отправляются.</p>
</template>

<style scoped>
.input-details { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 5px 12px; align-items: baseline; }
.character-count { font-size: .76rem; color: var(--muted); margin: 9px 0 0; font-variant-numeric: tabular-nums; }
.is-long { color: var(--red); }
.greeting { border-left: 3px solid var(--green); padding: 13px 16px; background: var(--green-light); border-radius: 0 9px 9px 0; font-size: 1.05rem; font-weight: 600; margin: 22px 0; min-height: 52px; }
button { align-self: flex-start; }
</style>
