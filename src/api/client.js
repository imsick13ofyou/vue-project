import { API_URL } from './config.js'

/** @type {Record<number, string>} */
const messages = {
  400: 'Проверьте введённые данные.',
  401: 'Сессия истекла. Войдите снова.',
  403: 'Доступ запрещён. Проверьте настройки сервера.',
  404: 'Запись не найдена.',
  409: 'Такая запись уже существует.',
  413: 'Слишком большой запрос.',
  415: 'Неподдерживаемый формат запроса.',
  429: 'Слишком много запросов. Повторите попытку позже.',
  500: 'Ошибка сервера. Повторите попытку.',
  503: 'Сервер временно недоступен.',
}
let unauthorized = () => {}
let session = 0

/** @param {() => void} callback */
export function onUnauthorized(callback) {
  unauthorized = callback
}

export function invalidateSession() {
  session++
}

/**
 * @template T
 * @param {string} path
 * @param {{method?: string, body?: object, publicRequest?: boolean, query?: Record<string, string|number|undefined>}} [options]
 * @returns {Promise<T>}
 */
export async function request(path, { method = 'GET', body, publicRequest = false, query } = {}) {
  const generation = session
  const suffix = query ? '?' + new URLSearchParams(Object.entries(query).filter(([, value]) => value !== undefined).map(([key, value]) => [key, String(value)])) : ''
  let response
  try {
    response = await fetch(API_URL + path + suffix, {
      method,
      credentials: 'include',
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(60000),
    })
  } catch {
    throw new Error('Не удалось подключиться к серверу. Повторите попытку.')
  }
  if (!publicRequest && generation !== session) throw new Error('Сессия изменилась.')
  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    const error = Object.assign(new Error(messages[response.status] || 'Не удалось выполнить запрос.'), {
      status: response.status,
      detail: data.message,
      retryAfter: response.headers.get('Retry-After'),
    })
    if (response.status === 401 && !publicRequest && generation === session) unauthorized()
    throw error
  }
  const result = response.status === 204 ? undefined : await response.json()
  if (!publicRequest && generation !== session) throw new Error('Сессия изменилась.')
  return /** @type {T} */ (result)
}
