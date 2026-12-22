<template>
  <q-page class="lesson-page">
    <h1 class="lesson-title">Курсы ({{ courses.length }})</h1>
    <q-banner v-if="loading" class="lesson-surface" role="status">Загрузка курсов…</q-banner>
    <q-banner v-else-if="error" class="lesson-surface text-negative q-mb-md" role="alert">
      {{ error }}
      <template #action><q-btn flat no-caps label="Повторить" @click="load" /></template>
    </q-banner>
    <q-banner v-else-if="!courses.length" class="lesson-surface">Курсов пока нет.</q-banner>
    <div v-if="!loading && !error" class="row q-col-gutter-md">
      <div v-for="course in courses" :key="course.id" class="col-12 col-sm-6 col-md-4">
        <q-card flat bordered tag="article" class="lesson-surface full-height">
          <q-card-section class="q-pa-lg">
            <h2 class="lesson-card-title q-mb-xs">{{ course.title }}</h2>
            <p class="lesson-muted q-ma-none">{{ course.category }}</p>
          </q-card-section>
          <q-card-actions>
            <q-btn v-if="auth.user" flat no-caps color="primary" class="lesson-button"
              :label="subscribed(course.id) ? 'Отписаться' : 'Подписаться'"
              :disable="Boolean(saving)" :loading="saving === course.id" @click="toggle(course.id)" />
            <q-btn v-else flat no-caps color="primary" label="Войти для подписки" :to="{ name: 'login' }" />
          </q-card-actions>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'
import { useQuasar } from 'quasar'
import { getCourses, getSubscriptions, subscribe, unsubscribe } from '../api/catalog.js'
import { useAuthStore } from '../stores/auth.js'

const auth = useAuthStore()
const $q = useQuasar()
const courses = ref([])
const subscriptions = ref([])
const loading = ref(false)
const saving = ref('')
const error = ref('')
let revision = 0

const subscribed = (id) => subscriptions.value.some((item) => item.courseId === id)
async function load() {
  const current = ++revision
  loading.value = true
  error.value = ''
  subscriptions.value = []
  try {
    const [catalog, list] = await Promise.all([
      getCourses(),
      auth.user ? getSubscriptions() : [],
    ])
    if (revision !== current) return
    courses.value = catalog
    subscriptions.value = list
  } catch (err) {
    if (revision === current) error.value = err.message
  } finally {
    if (revision === current) loading.value = false
  }
}
watch(() => auth.user?.id, load, { immediate: true })
onUnmounted(() => { revision++ })

async function toggle(id) {
  if (saving.value || !auth.user) return
  saving.value = id
  try {
    if (subscribed(id)) await unsubscribe(id)
    else await subscribe(id)
    await load()
  } catch (err) {
    $q.notify({ type: 'negative', message: err.message })
    if (err.status === 409 || err.status === 404) await load()
  } finally { saving.value = '' }
}
</script>
