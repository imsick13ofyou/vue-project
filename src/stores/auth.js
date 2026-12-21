import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useLocalStorage } from '../composables/useLocalStorage.js'
import { authenticate } from '../api/auth.js'

export const useAuthStore = defineStore('auth', () => {
  const { state: user } = useLocalStorage(
    'vue-session-9-user',
    null,
    (value) => value === null || (typeof value?.id === 'string' && typeof value.name === 'string'),
  )
  const { state: attempts } = useLocalStorage(
    'vue-session-9-attempts',
    { count: 0, lockedUntil: 0 },
    (value) => Number.isInteger(value?.count) && Number.isFinite(value.lockedUntil),
  )
  const loading = ref(false)
  const error = ref('')

  async function login(username, password) {
    if (loading.value || attempts.value.lockedUntil > Date.now()) return false
    if (attempts.value.lockedUntil) attempts.value = { count: 0, lockedUntil: 0 }

    loading.value = true
    error.value = ''
    try {
      const authenticated = await authenticate(username, password)
      if (!authenticated) {
        attempts.value.count += 1
        if (attempts.value.count >= 3) {
          attempts.value.lockedUntil = Date.now() + 10000
        }
        error.value = 'Неверный логин или пароль.'
        return false
      }

      user.value = authenticated
      attempts.value = { count: 0, lockedUntil: 0 }
      return true
    } catch {
      error.value =
        'Не удалось выполнить вход. Проверьте подключение к API (npm run api) и повторите попытку.'
      return false
    } finally {
      loading.value = false
    }
  }

  function logout() {
    user.value = null
    error.value = ''
  }

  return { user, attempts, loading, error, login, logout }
})
