<script setup>
import { computed, ref } from "vue";

const grade = ref("");
const hasBadInput = ref(false);
const isInvalid = computed(
  () =>
    hasBadInput.value ||
    (grade.value !== "" &&
      (!Number.isFinite(grade.value) || grade.value < 0 || grade.value > 100)),
);
</script>

<template>
  <label for="grade">Баллы от 0 до 100</label>
  <input
    id="grade"
    v-model.number="grade"
    type="number"
    min="0"
    max="100"
    step="any"
    inputmode="decimal"
    :aria-invalid="isInvalid || undefined"
    aria-describedby="grade-result"
    @input="hasBadInput = $event.target.validity.badInput"
  />
  <p
    id="grade-result"
    class="grade-result"
    :class="{ error: isInvalid }"
    role="status"
  >
    <span v-if="isInvalid">Ошибка: число от 0 до 100</span>
    <span v-else-if="grade === ''">Введите баллы, чтобы увидеть оценку.</span>
    <span v-else-if="grade >= 90">Отлично</span>
    <span v-else-if="grade >= 75">Хорошо</span>
    <span v-else-if="grade >= 60">Удовлетворительно</span>
    <span v-else>Не сдал</span>
  </p>
</template>

<style scoped>
.grade-result {
  margin: 12px 0 0;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--green-light);
  font-weight: 600;
}
.error {
  background: var(--background);
  color: var(--red);
}
input[aria-invalid="true"] {
  border-color: var(--red);
}
</style>
