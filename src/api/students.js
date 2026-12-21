import { API_URL } from './config.js'

const url = `${API_URL}/students`

async function request(path = '', method = 'GET', body) {
  const response = await fetch(url + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(10000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  if (method !== 'DELETE') return response.json()
}

export const getStudents = () => request()
export const createStudent = (student) => request('', 'POST', student)
export const patchStudent = (id, changes) => request('/' + encodeURIComponent(id), 'PATCH', changes)
export const deleteStudent = (id) => request('/' + encodeURIComponent(id), 'DELETE')
