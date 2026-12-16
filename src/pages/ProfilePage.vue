<template>
  <q-page class="lesson-page lesson-page--narrow">
    <h1 class="lesson-title">Карточка профиля</h1>
    <q-card flat bordered class="lesson-surface">
      <q-card-section class="q-pa-lg">
        <h2 class="lesson-card-title">Иванов Станислав</h2>
        <p class="lesson-muted q-mb-md">Разработчица интерфейсов</p>
        <div class="row q-gutter-sm">
          <q-badge v-for="skill in skills" :key="skill" class="lesson-badge" :label="skill" />
        </div>
      </q-card-section>
      <q-separator />
      <q-card-actions class="q-pa-md q-gutter-xs">
        <q-btn
          unelevated
          no-caps
          class="lesson-button"
          :color="subscribed ? 'secondary' : 'primary'"
          :text-color="subscribed ? 'primary' : 'white'"
          :icon="subscribed ? 'check' : 'person_add'"
          :label="subscribed ? 'Вы подписаны' : 'Подписаться'"
          :aria-pressed="subscribed"
          @click="subscribed = !subscribed"
        />
        <q-btn outline no-caps disable class="lesson-button" color="primary" label="Написать" />
      </q-card-actions>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const skills = ['Vue', 'Quasar', 'JavaScript']
const subscribed = ref(false)
</script>
