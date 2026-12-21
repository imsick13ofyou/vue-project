<template>
  <q-page class="lesson-page lesson-page--narrow login-page">
    <h1 class="lesson-title">Вход</h1>
    <div v-if="auth.user" class="lesson-surface q-pa-lg">
      <p>Вы вошли как {{ auth.user.name }}.</p>
      <q-btn
        unelevated
        no-caps
        color="primary"
        class="lesson-button"
        label="На главную"
        :to="postLoginTarget"
      />
    </div>
    <q-form v-else greedy class="lesson-surface q-pa-lg" @submit="submit">
      <p class="lesson-muted q-mt-none q-mb-lg">
        Войдите, чтобы просматривать статистику студентов.
      </p>
      <q-input
        v-model.trim="username"
        outlined
        label="Логин"
        autocomplete="username"
        aria-required="true"
        :rules="[(value) => Boolean(value?.trim()) || 'Введите логин.']"
        :disable="auth.loading"
      />
      <q-input
        v-model="password"
        outlined
        type="password"
        label="Пароль"
        autocomplete="current-password"
        aria-required="true"
        :rules="[(value) => Boolean(value) || 'Введите пароль.']"
        :disable="auth.loading"
      />
      <q-banner v-if="auth.error" class="text-negative q-mb-md" role="alert">
        {{ auth.error }}
      </q-banner>
      <p v-if="remaining" class="lesson-muted" role="status">
        Повторите попытку через {{ remaining }} с.
      </p>
      <p v-if="auth.loading" class="lesson-muted" role="status">Выполняется вход…</p>
      <q-btn
        type="submit"
        unelevated
        no-caps
        color="primary"
        class="lesson-button full-width"
        label="Войти"
        :loading="auth.loading"
        :disable="remaining > 0"
      />
      <p class="lesson-muted q-mt-md q-mb-none">Учебная учётная запись: teacher / 12345.</p>
    </q-form>
  </q-page>
</template>

<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const username = ref('')
const password = ref('')
const now = ref(Date.now())
const timer = setInterval(() => {
  now.value = Date.now()
}, 100)
const remaining = computed(() =>
  Math.max(0, Math.ceil((auth.attempts.lockedUntil - now.value) / 1000)),
)
const postLoginTarget = computed(() => {
  const redirect = route.query.redirect
  if (
    typeof redirect === 'string' &&
    redirect.startsWith('/') &&
    !redirect.startsWith('//') &&
    router.resolve(redirect).meta.requiresAuth
  ) {
    return redirect
  }
  return { name: 'home' }
})
onUnmounted(() => clearInterval(timer))

async function submit() {
  if (remaining.value || auth.loading) return
  if (await auth.login(username.value, password.value)) {
    password.value = ''
    if (route.name === 'login') await router.replace(postLoginTarget.value)
  }
}
</script>

<style scoped>
.login-page {
  max-width: 520px;
}
</style>
