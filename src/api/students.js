import { request } from './client.js'

/** @typedef {{id:string,name:string,group:string,grade:number,studyStatus:string,academicLeaveUntil:string|null,added:string,updatedAt:string,performanceStatus:'Сдал'|'Не сдал'}} Student */
/** @typedef {Pick<Student,'name'|'group'|'grade'> & Partial<Pick<Student,'studyStatus'|'academicLeaveUntil'>>} StudentInput */
/** @typedef {{search?:string,sortBy?:'name'|'grade'|'group',order?:'asc'|'desc',page?:number,limit?:number}} StudentQuery */
/** @param {StudentQuery} query @returns {Promise<{items:Student[],total:number,page:number,limit:number}>} */
export const getStudents = (query) => request('/students', { query })
/** @param {string} id */
const path = (id) => '/students/' + encodeURIComponent(id)
/** @param {string} id @returns {Promise<Student>} */
export const getStudent = (id) => request(path(id))
/** @param {string} id @param {StudentQuery} query @returns {Promise<{previous:string|null,next:string|null}>} */
export const getNeighbors = (id, query) => request(path(id) + '/neighbors', { query })
/** @param {StudentInput} body @returns {Promise<Student>} */
export const createStudent = (body) => request('/students', { method: 'POST', body })
/** @param {string} id @param {Partial<StudentInput>} body @returns {Promise<Student>} */
export const patchStudent = (id, body) => request(path(id), { method: 'PATCH', body })
/** @param {string} id @returns {Promise<void>} */
export const deleteStudent = (id) => request(path(id), { method: 'DELETE' })
/** @param {string[]} ids @returns {Promise<{deleted:number}>} */
export const bulkDelete = (ids) => request('/students/bulk-delete', { method: 'POST', body: { ids } })
/** @param {string} id @returns {Promise<Student>} */
export const increaseGrade = (id) => request(path(id) + '/increase-grade', { method: 'POST' })
/** @returns {Promise<{total:number,passed:number,failed:number,averageGrade:number|null,bestStudent:Student|null}>} */
export const getStatistics = () => request('/statistics')
