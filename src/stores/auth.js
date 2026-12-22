import { defineStore } from 'pinia'
import { ref } from 'vue'
import { authenticate, getSession, endSession } from '../api/auth.js'
import { invalidateSession } from '../api/client.js'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const attempts = ref({ lockedUntil: 0 })
  const loading = ref(false)
  const error = ref('')
  let initialized = false
  let restoring

  function clear() {
    invalidateSession()
    user.value = null
  }

  async function restore() {
    if (initialized) return
    if (!restoring) restoring = (async () => {
      try {
        user.value = (await getSession()).user
        initialized = true
      } catch (err) {
        if (err.status === 401) initialized = true
        else error.value = err.message
      } finally {
        restoring = null
      }
    })()
    await restoring
  }

  async function login(username, password) {
    if (loading.value || attempts.value.lockedUntil > Date.now()) return false
    if (attempts.value.lockedUntil) attempts.value = { lockedUntil: 0 }
    loading.value = true
    error.value = ''
    try {
      const result = await authenticate(username, password)
      invalidateSession()
      user.value = result.user
      initialized = true
      attempts.value = { lockedUntil: 0 }
      return true
    } catch (err) {
      if (err.status === 429) {
        const seconds = Number(err.retryAfter)
        const dateDelay = Date.parse(err.retryAfter) - Date.now()
        const delay = err.retryAfter && Number.isFinite(seconds) ? seconds * 1000 : (dateDelay > 0 ? dateDelay : (err.detail === 'Login temporarily locked' ? 10000 : 60000))
        attempts.value.lockedUntil = Date.now() + delay
      }
      error.value = err.status === 401 ? 'Неверный логин или пароль.' : err.message
      return false
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    if (loading.value) return false
    loading.value = true
    try {
      await endSession()
      clear()
      error.value = ''
      return true
    } catch (err) {
      if (err.status === 401) { clear(); return true }
      error.value = err.message
      return false
    } finally {
      loading.value = false
    }
  }

  return { user, attempts, loading, error, restore, clear, login, logout }
})
