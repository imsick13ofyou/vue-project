<template>
  <q-page class="lesson-page lesson-page--narrow">
    <h1 class="lesson-title">Страница не найдена</h1>
    <p class="lesson-muted text-body1">Проверьте адрес или вернитесь на главную.</p>
    <q-btn
      :to="{ name: 'home' }"
      class="lesson-button"
      color="primary"
      unelevated
      label="На главную"
      no-caps
    />
  </q-page>
</template>
