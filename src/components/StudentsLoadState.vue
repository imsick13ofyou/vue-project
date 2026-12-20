<template>
  <div
    v-if="loading || saving"
    class="lesson-surface row items-center q-pa-lg q-gutter-sm"
    role="status"
  >
    <q-spinner color="primary" size="24px" aria-hidden="true" />
    <span>{{ saving ? 'Сохранение изменений…' : 'Загрузка студентов…' }}</span>
  </div>
  <q-banner v-else class="lesson-surface text-negative" role="alert">
    {{ loadError }}
    <template #action>
      <q-btn
        flat
        no-caps
        color="primary"
        class="lesson-button"
        label="Повторить"
        @click="store.loadStudents()"
      />
    </template>
  </q-banner>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useStudentsStore } from '../stores/students.js'

const store = useStudentsStore()
const { loading, loadError, saving } = storeToRefs(store)
</script>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .q-spinner {
    display: none;
  }
}
</style>
