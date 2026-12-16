<template>
  <q-page class="lesson-page">
    <h1 class="lesson-title">Студенты</h1>
    <q-banner v-if="storageError" class="lesson-surface text-negative q-mb-md" role="status">
      Не удалось прочитать или сохранить список в браузере.
    </q-banner>
    <q-table
      v-model:pagination="pagination"
      v-model:selected="selected"
      class="lesson-surface catalog-table"
      flat
      row-key="id"
      :rows="students"
      :columns="columns"
      :filter="search?.trim() || ''"
      :rows-per-page-options="[5, 10, 0]"
      selection="multiple"
      no-data-label="Список студентов пуст."
      no-results-label="Студенты не найдены. Измените запрос."
    >
      <template #top>
        <q-input
          v-model="search"
          class="catalog-search"
          dense
          outlined
          clearable
          label="Поиск студентов"
        >
          <template #prepend><q-icon name="search" /></template>
        </q-input>
        <div class="row q-gutter-sm">
          <q-btn
            v-if="selected.length"
            flat
            no-caps
            color="negative"
            class="lesson-button"
            :label="`Удалить выбранных (${selected.length})`"
            @click="confirmDelete(selected)"
          />
          <q-btn
            unelevated
            no-caps
            color="primary"
            icon="add"
            class="lesson-button"
            label="Добавить студента"
            @click="openEditor()"
          />
        </div>
      </template>
      <template #body-cell-grade="cell">
        <q-td :props="cell">
          <q-badge class="lesson-badge text-weight-medium">{{ cell.value }}</q-badge>
        </q-td>
      </template>
      <template #body-cell-status="cell">
        <q-td :props="cell">
          <q-badge
            :color="cell.row.grade >= passingGrade ? 'positive' : 'negative'"
            :label="cell.value"
          />
        </q-td>
      </template>
      <template #body-cell-actions="cell">
        <q-td :props="cell">
          <q-btn
            flat
            round
            icon="grade"
            class="row-action"
            color="primary"
            title="Изменить оценку"
            :aria-label="`Изменить оценку: ${cell.row.name}`"
            @click="changeGrade(cell.row)"
          />
          <q-btn
            flat
            round
            icon="edit"
            class="row-action"
            color="primary"
            title="Редактировать"
            :aria-label="`Редактировать: ${cell.row.name}`"
            @click="openEditor(cell.row)"
          />
          <q-btn
            flat
            round
            icon="delete_outline"
            class="row-action"
            color="negative"
            title="Удалить"
            :aria-label="`Удалить: ${cell.row.name}`"
            @click="confirmDelete([cell.row])"
          />
        </q-td>
      </template>
    </q-table>

    <q-dialog
      v-model="editorOpen"
      aria-labelledby="student-dialog-title"
      transition-show="fade"
      transition-hide="fade"
      :transition-duration="160"
    >
      <q-card class="lesson-surface catalog-dialog">
        <q-card-section>
          <h2 id="student-dialog-title" class="lesson-card-title">
            {{ draft.id ? 'Редактировать студента' : 'Добавить студента' }}
          </h2>
        </q-card-section>
        <q-form greedy @submit="saveStudent">
          <q-card-section class="q-pt-none">
            <q-input
              v-model="draft.name"
              autofocus
              outlined
              label="Имя и фамилия"
              aria-required="true"
              :rules="[required]"
            />
            <q-input
              v-model="draft.group"
              outlined
              label="Группа"
              aria-required="true"
              :rules="[required]"
            />
            <q-input
              v-model="draft.grade"
              outlined
              label="Оценка"
              inputmode="decimal"
              aria-required="true"
              :rules="[gradeRule]"
            />
          </q-card-section>
          <q-card-actions align="right" class="q-px-md q-pb-md">
            <q-btn
              v-close-popup
              flat
              no-caps
              color="primary"
              class="lesson-button"
              label="Отмена"
            />
            <q-btn
              type="submit"
              unelevated
              no-caps
              color="primary"
              class="lesson-button"
              label="Сохранить"
            />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { date, uid, useQuasar } from 'quasar'
import { useLocalStorage } from '@/composables/useLocalStorage.js'

const $q = useQuasar()
const passingGrade = 60
const gradeError = 'Введите число от 0 до 100.'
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

const { state: students, storageError } = useLocalStorage(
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

const columns = [
  {
    name: 'name',
    label: 'Студент',
    field: 'name',
    align: 'left',
    sortable: true,
    classes: 'catalog-text-cell',
  },
  {
    name: 'group',
    label: 'Группа',
    field: 'group',
    align: 'left',
    sortable: true,
    classes: 'catalog-text-cell',
  },
  { name: 'grade', label: 'Оценка', field: 'grade', align: 'right', sortable: true },
  {
    name: 'status',
    label: 'Статус',
    field: (row) => (row.grade >= passingGrade ? 'Сдал' : 'Не сдал'),
    align: 'left',
  },
  {
    name: 'added',
    label: 'Добавлен',
    field: 'added',
    align: 'left',
    format: (value) => value.split('-').reverse().join('.'),
  },
  { name: 'actions', label: 'Действия', field: 'id', align: 'right' },
]

const search = ref('')
const selected = ref([])
const pagination = ref({ sortBy: 'grade', descending: true, page: 1, rowsPerPage: 5 })
const editorOpen = ref(false)
const draft = ref({})
const required = (value) => Boolean(value?.trim()) || 'Заполните поле.'
const gradeRule = (value) => readGrade(value) !== null || gradeError

function readGrade(value) {
  const input = String(value ?? '').trim()
  if (!/^(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(input)) return null
  const grade = Number(input.replace(',', '.'))
  return grade >= 0 && grade <= 100 ? grade : null
}

function openEditor(student) {
  draft.value = student ? { ...student } : { name: '', group: '', grade: '' }
  editorOpen.value = true
}

function saveStudent() {
  const { id, name, group, grade } = draft.value
  const details = { name: name.trim(), group: group.trim(), grade: readGrade(grade) }
  if (id) {
    Object.assign(
      students.value.find((student) => student.id === id),
      details,
    )
  } else {
    students.value.push({ ...details, id: uid(), added: date.formatDate(new Date(), 'YYYY-MM-DD') })
  }
  editorOpen.value = false
  $q.notify({ type: 'positive', message: id ? 'Данные студента обновлены.' : 'Студент добавлен.' })
}

function changeGrade(student) {
  $q.dialog({
    title: 'Изменить оценку',
    message: `${student.name}. Введите число от 0 до 100.`,
    prompt: {
      model: String(student.grade),
      type: 'text',
      inputmode: 'decimal',
      'aria-label': 'Оценка',
    },
    cancel: { label: 'Отмена', flat: true, noCaps: true },
    ok: { label: 'Сохранить', noCaps: true },
  }).onOk((value) => {
    const grade = readGrade(value)
    if (grade === null) {
      $q.notify({ type: 'negative', message: gradeError })
      return
    }
    student.grade = grade
    $q.notify({ type: 'positive', message: 'Оценка обновлена.' })
  })
}

function confirmDelete(rows) {
  const ids = new Set(rows.map((row) => row.id))
  $q.dialog({
    title: rows.length === 1 ? 'Удалить студента?' : 'Удалить выбранных студентов?',
    message: rows.length === 1 ? rows[0].name : `Выбрано записей: ${rows.length}.`,
    cancel: { label: 'Отмена', flat: true, noCaps: true },
    ok: { label: 'Удалить', color: 'negative', noCaps: true },
  }).onOk(() => {
    students.value = students.value.filter((student) => !ids.has(student.id))
    selected.value = selected.value.filter((student) => !ids.has(student.id))
    $q.notify({ type: 'positive', message: 'Выбранные записи удалены.' })
  })
}
</script>
