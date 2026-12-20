export async function authenticate(username, password) {
  const query = new URLSearchParams({ username })
  const response = await fetch(`http://127.0.0.1:3000/users?${query}`, {
    signal: AbortSignal.timeout(10000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)

  const users = await response.json()
  const user = users.find((user) => user.username === username && user.password === password)
  return user ? { id: user.id, name: user.name } : null
}
