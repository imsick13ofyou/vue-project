<script setup>
import { ref } from "vue";

const username = ref("");
</script>

<template>
  <div class="username-field">
    <label for="registration-name">Имя пользователя</label>
    <input
      id="registration-name"
      v-model="username"
      type="text"
      placeholder="Введите имя"
      autocomplete="off"
      aria-describedby="registration-help character-count"
    />
    <div class="input-details">
      <p id="registration-help" class="help-text">
        Для регистрации — от 4 символов.
      </p>
      <p
        id="character-count"
        class="character-count"
        :class="{ 'is-long': username.length >= 12 }"
      >
        Символов: {{ username.length }}
      </p>
    </div>
  </div>
  <p class="greeting" aria-live="polite">
    {{ username ? `Привет, ${username}!` : "Как к вам обращаться?" }}
  </p>
  <button type="button" :disabled="username.length < 4">Регистрация</button>
</template>

<style scoped>
.input-details {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 5px 12px;
  align-items: baseline;
}
.character-count {
  font-size: 0.875rem;
  color: var(--muted);
  margin: 8px 0 0;
  font-variant-numeric: tabular-nums;
}
.is-long {
  color: var(--red);
}
.greeting {
  padding: 14px 16px;
  background: var(--green-light);
  border-radius: 12px;
  font-size: 1.0625rem;
  font-weight: 600;
  margin: 16px 0;
}
</style>
