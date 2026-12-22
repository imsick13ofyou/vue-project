import { request } from './client.js'

/** @typedef {{id:string, login:string, email:string, name:string|null, role:'teacher'}} Teacher */
/** @param {string} login @param {string} password @returns {Promise<{user:Teacher, expiresAt:string}>} */
export const authenticate = (login, password) =>
  request('/auth/login', { method: 'POST', body: { login, password }, publicRequest: true })
/** @returns {Promise<{user:Teacher}>} */
export const getSession = () => request('/auth/me', { publicRequest: true })
export const endSession = () => request('/auth/logout', { method: 'POST', publicRequest: true })
