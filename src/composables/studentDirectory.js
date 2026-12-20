import { useLocalStorage } from './useLocalStorage.js'

export const passingGrade = 60

const initialStudents = [
  ['Анна Волкова', 'ВИ-24', 94, '2026-09-02'],
  ['Илья Орлов', 'ИТ-24', 78, '2026-09-03'],
  ['Софья Миронова', 'ВИ-24', 88, '2026-09-03'],
  ['Михаил Петров', 'ИТ-24', 57, '2026-09-04'],
  ['Дарья Белова', 'ПИ-24', 100, '2026-09-04'],
  ['Кирилл Соколов', 'ПИ-24', 66, '2026-09-05'],
  ['Мария Кузнецова', 'ВИ-24', 60, '2026-09-06'],
  ['Артём Фомин', 'ИТ-24', 49, '2026-09-07'],
].map(([name, group, grade, added], index) => ({
  id: String(index + 1),
  name,
  group,
  grade,
  added,
}))

export const { state: students, storageError } = useLocalStorage(
  'vue-session-5-students',
  initialStudents,
  (value) =>
    Array.isArray(value) &&
    value.every(
      (row) =>
        typeof row?.id === 'string' &&
        typeof row.name === 'string' &&
        typeof row.group === 'string' &&
        typeof row.grade === 'number' &&
        row.grade >= 0 &&
        row.grade <= 100 &&
        typeof row.added === 'string',
    ),
)

export function studentStatus(grade) {
  return grade >= passingGrade ? 'Сдал' : 'Не сдал'
}
