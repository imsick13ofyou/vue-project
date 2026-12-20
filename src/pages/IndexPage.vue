<template>
  <q-page class="lesson-page">
    <h1 class="lesson-title">Главная</h1>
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
  </q-page>
</template>

<script setup>
import { students } from '../composables/studentDirectory.js'
</script>

<style scoped>
.student-link {
  overflow-wrap: anywhere;
}
.student-link:focus-visible {
  outline-offset: -3px !important;
}
</style>
