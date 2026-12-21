import { API_URL } from './config.js'

export async function authenticate(username, password) {
  const query = new URLSearchParams({ username })
  const response = await fetch(`${API_URL}/users?${query}`, {
    signal: AbortSignal.timeout(10000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)

  const users = await response.json()
  const user = users.find((user) => user.username === username && user.password === password)
  return user ? { id: user.id, name: user.name } : null
}
