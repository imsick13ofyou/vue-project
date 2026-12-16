<script setup>
import { ref } from "vue";

const MIN_COUNT = 0;
const MAX_COUNT = 20;
const count = ref(0);
const step = ref(1);

function isValidStep() {
  return (
    typeof step.value === "number" &&
    Number.isFinite(step.value) &&
    step.value > 0
  );
}

function increase() {
  if (!isValidStep()) return;
  count.value = Math.min(MAX_COUNT, count.value + step.value);
}

function decrease() {
  if (!isValidStep()) return;
  count.value = Math.max(MIN_COUNT, count.value - step.value);
}
</script>

<template>
  <div class="counter-preview">
    <p class="counter-value" aria-live="polite" aria-atomic="true">
      {{ count }}
    </p>
    <p class="range-label">Диапазон: {{ MIN_COUNT }}–{{ MAX_COUNT }}</p>
  </div>
  <div class="step-field">
    <label for="counter-step">Шаг счётчика</label>
    <input
      id="counter-step"
      v-model.number="step"
      type="number"
      step="any"
      inputmode="decimal"
      aria-describedby="step-help"
      :aria-invalid="!isValidStep()"
    />
    <p
      id="step-help"
      class="help-text"
      aria-live="polite"
      :class="{ 'invalid-step': !isValidStep() }"
    >
      {{
        isValidStep()
          ? "Введите положительное число. Дробный шаг тоже подойдёт."
          : "Укажите конечное число больше нуля, чтобы продолжить."
      }}
    </p>
  </div>
  <div class="button-row">
    <button
      type="button"
      class="secondary"
      :disabled="count === MIN_COUNT || !isValidStep()"
      @click="decrease"
    >
      Уменьшить
    </button>
    <button
      type="button"
      :disabled="count === MAX_COUNT || !isValidStep()"
      @click="increase"
    >
      Увеличить
    </button>
  </div>
</template>

<style scoped>
.counter-preview {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 16px;
  margin-bottom: 16px;
}
.counter-value {
  margin: 0;
  font-size: 2.75rem;
  font-weight: 650;
  color: var(--green);
  letter-spacing: -0.035em;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
  min-width: 2ch;
}
.range-label {
  margin: 0;
  font-size: 0.875rem;
  color: var(--muted);
}
.step-field {
  margin-bottom: 20px;
}
.invalid-step {
  color: var(--red);
}
input[aria-invalid="true"] {
  border-color: var(--red);
}
</style>
