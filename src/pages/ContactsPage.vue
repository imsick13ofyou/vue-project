<template>
  <q-page class="lesson-page lesson-page--narrow">
    <h1 class="lesson-title">Контакты</h1>
    <q-list bordered separator class="lesson-surface" role="list">
      <q-item v-for="contact in contacts" :key="contact.label" class="q-pa-md" role="listitem">
        <q-item-section avatar>
          <q-icon :name="contact.icon" color="primary" />
        </q-item-section>
        <q-item-section>
          <q-item-label caption>{{ contact.label }}</q-item-label>
          <q-item-label>{{ contact.value }}</q-item-label>
        </q-item-section>
      </q-item>
    </q-list>
  </q-page>
</template>

<script setup>
const contacts = [
  { label: 'Электронная почта', value: 'vue@example.com', icon: 'mail_outline' },
  { label: 'Телефон', value: '+7 (000) 000-00-00', icon: 'phone' },
]
</script>
