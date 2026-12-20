<template>
  <q-page class="lesson-page lesson-page--narrow">
    <h1 class="lesson-title">О курсе</h1>
    <q-card flat class="lesson-surface">
      <q-card-section class="q-pa-lg">
        <p class="text-body1 q-mb-lg">
          Учебное приложение по Vue и Quasar. На занятии 6 мы связываем список студентов с
          карточками, открываем их по прямым ссылкам и обрабатываем неизвестные адреса.
        </p>
        <q-btn
          :to="{ name: 'home' }"
          color="primary"
          unelevated
          no-caps
          class="lesson-button"
          label="На главную"
        />
      </q-card-section>
    </q-card>
  </q-page>
</template>
