<script setup>
import { ref } from "vue";

const MAX_POINTS = 10;
const documentationUrl = "https://vuejs.org";
const username = ref("");
const points = ref(0);
const notificationsEnabled = ref(false);

function increasePoints() {
  points.value = Math.min(MAX_POINTS, points.value + 1);
}

function decreasePoints() {
  points.value = Math.max(0, points.value - 1);
}

function saveStudent() {
  if (username.value.trim().length < 3) return;
  alert(`Данные сохранены: ${username.value.trim()}`);
}

function resetStudent() {
  username.value = "";
  points.value = 0;
  notificationsEnabled.value = false;
}
</script>

<template>
  <div class="student-layout">
    <div class="student-details">
      <label for="student-name">Имя</label>
      <input
        id="student-name"
        v-model.trim="username"
        type="text"
        placeholder="Например, Анна"
        autocomplete="off"
        aria-describedby="student-name-help"
      />
      <p id="student-name-help" class="help-text">
        Для сохранения нужно не менее 3 символов без пробелов по краям.
      </p>
      <p class="student-greeting" aria-live="polite">
        {{ username ? `Привет, ${username}` : "Введите имя, чтобы начать" }}
      </p>
      <label class="notification-label" for="student-notifications">
        <input
          id="student-notifications"
          v-model="notificationsEnabled"
          type="checkbox"
        />
        Включить уведомления
      </label>
      <p class="notification-status" aria-live="polite">
        Уведомления: {{ notificationsEnabled ? "включены" : "выключены" }}
      </p>
    </div>
    <div class="points-panel">
      <h3>Баллы за практику</h3>
      <p
        class="points-value"
        :class="{
          'points-zero': points === 0,
          'points-max': points === MAX_POINTS,
        }"
        aria-live="polite"
        aria-atomic="true"
      >
        {{ points }} / {{ MAX_POINTS }}
      </p>
      <div class="points-controls">
        <button
          type="button"
          class="secondary point-button"
          aria-label="Уменьшить баллы"
          :disabled="points === 0"
          @click="decreasePoints"
        >
          −
        </button>
        <span class="points-hint">По одному за клик</span>
        <button
          type="button"
          class="point-button"
          aria-label="Увеличить баллы"
          :disabled="points === MAX_POINTS"
          @click="increasePoints"
        >
          +
        </button>
      </div>
    </div>
  </div>
  <div class="student-footer">
    <div class="button-row">
      <button
        type="button"
        :disabled="username.trim().length < 3"
        @click="saveStudent"
      >
        Сохранить
      </button>
      <button type="button" class="secondary" @click="resetStudent">
        Сбросить
      </button>
    </div>

  </div>
</template>

<style scoped>
.student-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}
.student-greeting {
  margin: 24px 0;
  color: var(--green);
  font-size: 1.2rem;
  font-weight: 650;
  letter-spacing: -0.02em;
}
.notification-label {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-weight: 500;
  cursor: pointer;
  margin: 0;
  line-height: 1.5;
}
.notification-label input {
  margin: 0;
}
.notification-status {
  margin: 0 0 0 28px;
  font-size: 0.875rem;
  color: var(--muted);
}
.points-panel {
  padding: 20px;
  background: var(--background);
  border-radius: 12px;
  text-align: center;
}
h3 {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--muted);
}
.points-value {
  margin: 18px 0 22px;
  font-size: 2.5rem;
  line-height: 1;
  letter-spacing: -0.035em;
  font-weight: 500;
  color: var(--green);
  font-variant-numeric: tabular-nums;
}
.points-zero {
  color: var(--muted);
}
.points-max {
  color: var(--red);
  font-weight: 800;
}
.points-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
}
.point-button {
  width: 44px;
  padding: 8px;
  flex-shrink: 0;
  font-size: 1.25rem;
}
.points-hint {
  color: var(--muted);
  font-size: 0.875rem;
}
.student-footer {
  margin-top: 30px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}
a {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 44px;
  font-size: 0.875rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
@media (max-width: 1000px) {
  .student-layout {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 760px) {
  .student-footer {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }
}
</style>
