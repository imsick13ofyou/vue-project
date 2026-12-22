import { request } from './client.js'

/** @typedef {{id:string,title:string,genre:string,pages:number,read:boolean}} Book */
/** @typedef {{id:string,title:string,category:string}} Course */
/** @typedef {{courseId:string,title:string,category:string,createdAt:string}} Subscription */
/** @typedef {{name:string,email:string,age:number,consent:boolean}} RegistrationInput */
/** @typedef {RegistrationInput & {id:string,createdAt:string}} Registration */

/** @param {string} search @returns {Promise<Book[]>} */
export const getBooks = (search) => request('/books', { query: { search } })
/** @param {Omit<Book,'id'>} body @returns {Promise<Book>} */
export const createBook = (body) => request('/books', { method: 'POST', body })
/** @param {string} id @param {Partial<Omit<Book,'id'>>} body @returns {Promise<Book>} */
export const updateBook = (id, body) => request('/books/' + encodeURIComponent(id), { method: 'PATCH', body })
/** @param {string} id @returns {Promise<void>} */
export const deleteBook = (id) => request('/books/' + encodeURIComponent(id), { method: 'DELETE' })
/** @returns {Promise<Course[]>} */
export const getCourses = () => request('/courses', { publicRequest: true })
/** @returns {Promise<Subscription[]>} */
export const getSubscriptions = () => request('/subscriptions')
/** @param {string} courseId @returns {Promise<{courseId:string,createdAt:string}>} */
export const subscribe = (courseId) => request('/subscriptions', { method: 'POST', body: { courseId } })
/** @param {string} id @returns {Promise<void>} */
export const unsubscribe = (id) => request('/subscriptions/' + encodeURIComponent(id), { method: 'DELETE' })
/** @param {RegistrationInput} body @returns {Promise<Registration>} */
export const register = (body) => request('/registrations', { method: 'POST', body, publicRequest: true })
