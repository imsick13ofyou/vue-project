<script setup>
import { computed, ref } from "vue";

const passingGrade = 60;
const students = ref([
  { id: 1, name: "Анна", grade: 95 },
  { id: 2, name: "Михаил", grade: 78 },
  { id: 3, name: "Софья", grade: 60 },
  { id: 4, name: "Денис", grade: 5 },
]);
const gradeFormat = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 1,
});
const statistics = computed(() => {
  const grades = students.value.map((student) => student.grade);
  if (grades.length === 0) {
    return { maximum: "—", minimum: "—", average: "—", passed: 0 };
  }

  const total = grades.reduce((sum, grade) => sum + grade, 0);
  return {
    maximum: Math.max(...grades),
    minimum: Math.min(...grades),
    average: gradeFormat.format(total / grades.length),
    passed: grades.filter((grade) => grade >= passingGrade).length,
  };
});

function changeGrade(student, change) {
  student.grade = Math.min(100, Math.max(0, student.grade + change));
}
</script>

<template>
  <div role="status" aria-atomic="true">
    <dl class="statistics">
      <div>
        <dt>Максимум</dt>
        <dd>{{ statistics.maximum }}</dd>
      </div>
      <div>
        <dt>Минимум</dt>
        <dd>{{ statistics.minimum }}</dd>
      </div>
      <div>
        <dt>Средний балл</dt>
        <dd>{{ statistics.average }}</dd>
      </div>
      <div>
        <dt>Сдали</dt>
        <dd>{{ statistics.passed }}</dd>
      </div>
    </dl>
  </div>
  <p class="help-text">Проходной балл: {{ passingGrade }}.</p>
  <ul
    v-if="students.length"
    class="exercise-list"
    role="list"
    aria-label="Оценки студентов"
  >
    <li v-for="student in students" :key="student.id">
      <span>{{ student.name }}</span>
      <div class="grade-controls">
        <button
          type="button"
          class="secondary"
          :aria-label="`−5 баллов: ${student.name}`"
          :disabled="student.grade === 0"
          @click="changeGrade(student, -5)"
        >
          −5
        </button>
        <span class="student-grade">{{ student.grade }}</span>
        <button
          type="button"
          class="secondary"
          :aria-label="`+5 баллов: ${student.name}`"
          :disabled="student.grade === 100"
          @click="changeGrade(student, 5)"
        >
          +5
        </button>
      </div>
    </li>
  </ul>
  <p v-else class="help-text">Список студентов пуст.</p>
</template>

<style scoped>
.statistics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin: 0;
  padding: 16px;
  border-radius: 12px;
  background: var(--green-light);
}
dt {
  color: var(--muted);
  font-size: 0.875rem;
}
dd {
  margin: 4px 0 0;
  color: var(--green);
  font-size: 1.375rem;
  font-weight: 650;
}
dd,
.student-grade {
  font-variant-numeric: tabular-nums;
}
.grade-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}
.grade-controls button {
  min-width: 44px;
  padding-inline: 8px;
}
.student-grade {
  min-width: 3ch;
  text-align: center;
}
@media (max-width: 900px) {
  .statistics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
