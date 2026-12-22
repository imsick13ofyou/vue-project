<template>
  <q-page class="lesson-page lesson-page--narrow">
    <h1 class="lesson-title">Карточка профиля</h1>
    <q-banner v-if="loading" class="lesson-surface" role="status">Загрузка профиля…</q-banner>
    <q-banner v-else-if="loadError" class="lesson-surface text-negative" role="alert">
      {{ loadError }}
      <template #action><q-btn flat no-caps label="Повторить" @click="load" /></template>
    </q-banner>
    <template v-else>
      <q-card flat bordered class="lesson-surface">
        <q-card-section class="q-pa-lg">
          <h2 class="lesson-card-title">{{ auth.user?.name || auth.user?.login }}</h2>
          <p class="lesson-muted">Преподаватель</p>
          <q-form greedy @submit="save">
            <q-input v-model.trim="name" outlined label="Имя" :disable="saving"
              :rules="[(v) => (v.length > 0 && v.length <= 255) || 'Введите от 1 до 255 символов']" />
            <q-input v-model.trim="email" outlined label="Электронная почта" type="email" :disable="saving"
              :rules="[(v) => (v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) || 'Введите корректный email']" />
            <q-banner v-if="error" class="text-negative" role="alert">{{ error }}</q-banner>
            <q-btn type="submit" unelevated no-caps color="primary" class="lesson-button"
              label="Сохранить" :loading="saving" />
          </q-form>
        </q-card-section>
      </q-card>
      <h2 class="lesson-card-title q-mt-lg">Подписки на курсы</h2>
      <q-banner v-if="!subscriptions.length" class="lesson-surface">Подписок пока нет.</q-banner>
      <q-list v-else separator class="lesson-surface">
        <q-item v-for="course in subscriptions" :key="course.courseId">
          <q-item-section>
            <q-item-label>{{ course.title }}</q-item-label>
            <q-item-label caption>{{ course.category }}</q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-btn flat no-caps color="primary" label="Отписаться" :disable="saving || unsubscribing"
              @click="unsubscribe(course.courseId)" />
          </q-item-section>
        </q-item>
      </q-list>
      <q-btn flat no-caps color="primary" class="lesson-button q-mt-md" label="К каталогу курсов" to="/courses" />
    </template>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { getProfile, updateProfile } from '../api/profile.js'
import { getSubscriptions, unsubscribe as removeSubscription } from '../api/catalog.js'
import { useAuthStore } from '../stores/auth.js'

const auth = useAuthStore()
const $q = useQuasar()
const name = ref('')
const email = ref('')
const subscriptions = ref([])
const loading = ref(false)
const saving = ref(false)
const unsubscribing = ref(false)
const loadError = ref('')
const error = ref('')

async function load() {
  loading.value = true
  loadError.value = ''
  try {
    const [profile, list] = await Promise.all([getProfile(), getSubscriptions()])
    auth.user = profile.user
    name.value = profile.user.name || ''
    email.value = profile.user.email
    subscriptions.value = list
  } catch (err) { loadError.value = err.message }
  finally { loading.value = false }
}
load()

async function save() {
  if (saving.value) return
  saving.value = true
  error.value = ''
  try {
    const { user } = await updateProfile({ name: name.value, email: email.value })
    auth.user = user
    $q.notify({ type: 'positive', message: 'Профиль сохранён.' })
  } catch (err) { error.value = err.message }
  finally { saving.value = false }
}

async function unsubscribe(id) {
  if (unsubscribing.value) return
  unsubscribing.value = true
  try {
    await removeSubscription(id)
    subscriptions.value = await getSubscriptions()
    $q.notify({ type: 'positive', message: 'Подписка отменена.' })
  } catch (err) { $q.notify({ type: 'negative', message: err.message }) }
  finally { unsubscribing.value = false }
}
</script>
