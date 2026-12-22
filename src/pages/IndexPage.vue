<template>
  <q-page class="lesson-page">
    <h1 class="lesson-title">Главная</h1>
    <StudentsLoadState v-if="loading || saving || loadError || !loaded" />
    <template v-else>
      <dl
        class="lesson-surface student-stats q-pa-lg q-mt-none q-mb-lg"
        aria-label="Статистика студентов"
      >
        <div><dt class="lesson-muted">Всего студентов</dt><dd>{{ statistics?.total ?? 0 }}</dd></div>
        <div><dt class="lesson-muted">Сдали</dt><dd>{{ statistics?.passed ?? 0 }}</dd></div>
        <div><dt class="lesson-muted">Средний балл</dt><dd>{{ statistics?.averageGrade ?? '—' }}</dd></div>
        <div>
          <dt class="lesson-muted">Не сдали</dt>
          <dd class="failed-count text-negative">{{ failedCount }}</dd>
        </div>
        <div>
          <dt class="lesson-muted">Лучший студент</dt>
          <dd v-if="bestStudent" class="best-student">
            {{ bestStudent.name }} <q-badge class="lesson-badge">{{ bestStudent.grade }}</q-badge>
          </dd>
          <dd v-else class="lesson-muted">Нет студентов</dd>
        </div>
      </dl>
      <h2 class="lesson-card-title q-mb-md">Список студентов</h2>
      <q-banner v-if="!students.length" class="lesson-surface">Список студентов пуст.</q-banner>
      <q-list v-else separator class="lesson-surface">
        <q-item
          v-for="student in students"
          :key="student.id"
          :to="{ name: 'student', params: { id: student.id } }"
          class="student-link lesson-nav-link"
        >
          <q-item-section>
            <q-item-label class="text-weight-medium">{{ student.name }}</q-item-label>
          </q-item-section>
          <q-item-section side><q-icon name="chevron_right" color="primary" /></q-item-section>
        </q-item>
      </q-list>
      <q-pagination v-if="total > query.limit" class="q-mt-md" :model-value="query.page" :max="Math.ceil(total / query.limit)" :max-pages="5" direction-links @update:model-value="page => store.loadStudents({ ...query, page })" />
    </template>
  </q-page>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import StudentsLoadState from '../components/StudentsLoadState.vue'
import { useStudentsStore } from '../stores/students.js'

const store = useStudentsStore()
const { students, failedCount, bestStudent, loading, loaded, loadError, saving, statistics, total, query } =
  storeToRefs(store)
store.loadStudents({ search: '', sortBy: 'name', order: 'asc', page: 1, limit: 20 })
</script>

<style scoped>
.student-stats {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 16px 40px;
  overflow-wrap: anywhere;
}
.student-stats dd {
  margin: 4px 0 0;
  font-weight: 650;
}
.failed-count {
  font-size: 1.5rem;
  font-variant-numeric: tabular-nums;
}
.best-student {
  font-size: 1.125rem;
  line-height: 1.5;
}
.student-link {
  overflow-wrap: anywhere;
}
.student-link:focus-visible {
  outline-offset: -3px !important;
}
</style>
