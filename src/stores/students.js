import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import * as api from '../api/students.js'

export const passingGrade = 60

export const useStudentsStore = defineStore('students', () => {
  const students = ref([])
  const loading = ref(false)
  const loaded = ref(false)
  const loadError = ref('')
  const saving = ref(false)
  const total = ref(0)
  const statistics = ref(null)
  const query = ref({ search: '', sortBy: 'grade', order: 'desc', page: 1, limit: 5 })
  const failedCount = computed(() => statistics.value?.failed ?? 0)
  const bestStudent = computed(() => statistics.value?.bestStudent ?? null)
  let revision = 0
  let generation = 0

  function reset() {
    revision++
    generation++
    students.value = []
    statistics.value = null
    total.value = 0
    loading.value = loaded.value = saving.value = false
    loadError.value = ''
    query.value = { search: '', sortBy: 'grade', order: 'desc', page: 1, limit: 5 }
  }

  async function loadStudents(params = query.value) {
    query.value = { ...params }
    const current = ++revision
    loading.value = true
    loadError.value = ''
    try {
      const [result, stats] = await Promise.all([api.getStudents(params), api.getStatistics()])
      if (current !== revision) return
      total.value = result.total
      statistics.value = stats
      const lastPage = Math.max(1, Math.ceil(result.total / params.limit))
      if (params.page > lastPage) return await loadStudents({ ...params, page: lastPage })
      students.value = result.items
      loaded.value = true
    } catch (err) {
      if (current === revision) loadError.value = err.message
    } finally {
      if (current === revision) loading.value = false
    }
  }

  async function mutate(action) {
    if (saving.value) throw new Error('Запрос уже выполняется.')
    saving.value = true
    const current = generation
    try {
      const result = await action()
      if (current === generation) await loadStudents()
      return result
    } finally {
      if (current === generation) saving.value = false
    }
  }

  const createStudent = (student) => mutate(() => api.createStudent(student))
  const updateStudent = (id, changes) => mutate(() => api.patchStudent(id, changes))
  const deleteStudents = (ids) => mutate(() => ids.length === 1 ? api.deleteStudent(ids[0]) : api.bulkDelete(ids))
  const increaseGrade = (id) => mutate(() => api.increaseGrade(id))

  return { students, loading, loaded, loadError, saving, total, statistics, query, failedCount, bestStudent, reset, loadStudents, createStudent, updateStudent, deleteStudents, increaseGrade }
})

export function studentStatus(grade) {
  return grade >= passingGrade ? 'Сдал' : 'Не сдал'
}
