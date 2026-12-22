import { request } from './client.js'

/** @typedef {import('./auth.js').Teacher} Teacher */
/** @returns {Promise<{user:Teacher}>} */
export const getProfile = () => request('/users/me')
/** @param {{name:string,email:string}} body @returns {Promise<{user:Teacher}>} */
export const updateProfile = (body) => request('/users/me', { method: 'PATCH', body })
