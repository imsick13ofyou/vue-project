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

  const failedCount = computed(
    () => students.value.filter((student) => student.grade < passingGrade).length,
  )
  const bestStudent = computed(() =>
    students.value.reduce(
      (best, student) => (!best || student.grade > best.grade ? student : best),
      null,
    ),
  )

  async function loadStudents() {
    if (loading.value || saving.value) return
    loading.value = true
    loadError.value = ''
    try {
      students.value = await api.getStudents()
      loaded.value = true
    } catch {
      loadError.value =
        'Не удалось загрузить список студентов. Проверьте подключение к API (npm run api) и повторите попытку.'
    } finally {
      loading.value = false
    }
  }

  async function mutate(action) {
    if (loading.value || saving.value) throw new Error('Запрос уже выполняется')
    saving.value = true
    try {
      await action()
    } finally {
      saving.value = false
    }
  }

  async function createStudent(student) {
    await mutate(async () => {
      students.value.push(await api.createStudent(student))
    })
  }

  async function updateStudent(id, changes) {
    await mutate(async () => {
      const updated = await api.patchStudent(id, changes)
      const student = students.value.find((student) => student.id === id)
      if (student) Object.assign(student, updated)
    })
  }

  async function deleteStudents(ids) {
    await mutate(async () => {
      for (const id of ids) {
        await api.deleteStudent(id)
        students.value = students.value.filter((student) => student.id !== id)
      }
    })
  }

  async function increaseGrade(id) {
    const student = students.value.find((student) => student.id === id)
    if (student && student.grade < 100) {
      await updateStudent(id, { grade: Math.min(100, student.grade + 5) })
    }
  }

  return {
    students,
    loading,
    loaded,
    loadError,
    saving,
    failedCount,
    bestStudent,
    loadStudents,
    createStudent,
    updateStudent,
    deleteStudents,
    increaseGrade,
  }
})

export function studentStatus(grade) {
  return grade >= passingGrade ? 'Сдал' : 'Не сдал'
}
