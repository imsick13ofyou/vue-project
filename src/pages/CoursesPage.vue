<template>
  <q-page class="lesson-page">
    <h1 class="lesson-title">Курсы ({{ courses.length }})</h1>
    <div class="row q-col-gutter-md">
      <div v-for="course in courses" :key="course.title" class="col-12 col-sm-6 col-md-4">
        <q-card flat bordered tag="article" class="lesson-surface full-height">
          <q-card-section class="q-pa-lg">
            <h2 class="lesson-card-title q-mb-xs">{{ course.title }}</h2>
            <p class="lesson-muted q-ma-none">{{ course.category }}</p>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
const courses = [
  { title: 'Основы Vue', category: 'Разработка' },
  { title: 'Компоненты Quasar', category: 'Разработка' },
  { title: 'Маршрутизация во Vue', category: 'Разработка' },
  { title: 'Адаптивная вёрстка', category: 'Вёрстка' },
  { title: 'Формы и валидация', category: 'Интерфейсы' },
  { title: 'Доступность интерфейсов', category: 'Интерфейсы' },
]
</script>
