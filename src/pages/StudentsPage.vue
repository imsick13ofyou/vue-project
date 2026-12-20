<template>
  <q-page class="lesson-page">
    <h1 class="lesson-title">Студенты</h1>
    <StudentsLoadState v-if="loading || loadError || !loaded" />
    <q-table
      v-else
      v-model:pagination="pagination"
      v-model:selected="selected"
      class="lesson-surface catalog-table"
      flat
      row-key="id"
      :rows="filteredStudents"
      :columns="columns"
      :loading="saving && !editorOpen"
      loading-label="Выполняется запрос…"
      :rows-per-page-options="[5, 10, 0]"
      selection="multiple"
      :no-data-label="
        students.length ? 'Студенты не найдены. Измените запрос.' : 'Список студентов пуст.'
      "
    >
      <template #loading>
        <q-inner-loading
          :showing="saving && !editorOpen"
          color="primary"
          label="Выполняется запрос…"
          role="status"
        />
      </template>
      <template #top>
        <q-input
          v-model="search"
          class="catalog-search"
          dense
          outlined
          clearable
          label="Поиск по имени"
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
            :disable="saving"
          />
          <q-btn
            unelevated
            no-caps
            color="primary"
            icon="add"
            class="lesson-button"
            label="Добавить студента"
            @click="openEditor()"
            :disable="saving"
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
            no-caps
            color="primary"
            class="lesson-button"
            label="Подробнее"
            :aria-label="`Подробнее: ${cell.row.name}`"
            :to="{ name: 'student', params: { id: cell.row.id } }"
          />
          <q-btn
            flat
            round
            icon="grade"
            class="row-action"
            color="primary"
            title="Изменить оценку"
            :aria-label="`Изменить оценку: ${cell.row.name}`"
            @click="changeGrade(cell.row)"
            :disable="saving"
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
            :disable="saving"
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
            :disable="saving"
          />
        </q-td>
      </template>
    </q-table>

    <q-dialog
      v-model="editorOpen"
      :persistent="saving"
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
              :disable="saving"
            />
            <q-input
              v-model="draft.group"
              outlined
              label="Группа"
              aria-required="true"
              :rules="[required]"
              :disable="saving"
            />
            <q-input
              v-model="draft.grade"
              outlined
              label="Оценка"
              inputmode="decimal"
              aria-required="true"
              :rules="[gradeRule]"
              :disable="saving"
            />
            <q-select
              v-model="draft.studyStatus"
              outlined
              label="Статус обучения"
              :options="['Учится', 'Академический отпуск']"
              :disable="saving"
              class="q-mb-md"
            />
            <q-input
              v-if="draft.studyStatus === 'Академический отпуск'"
              v-model="draft.academicLeaveUntil"
              outlined
              type="date"
              stack-label
              label="Дата окончания академического отпуска"
              aria-required="true"
              :rules="[(value) => Boolean(value) || 'Укажите дату окончания отпуска.']"
              :disable="saving"
            />
            <q-banner v-if="saveError" class="text-negative" role="alert">{{ saveError }}</q-banner>
            <p v-if="saving" class="lesson-muted q-mb-none" role="status">Сохранение данных…</p>
          </q-card-section>
          <q-card-actions align="right" class="q-px-md q-pb-md">
            <q-btn
              v-close-popup
              flat
              no-caps
              color="primary"
              class="lesson-button"
              label="Отмена"
              :disable="saving"
            />
            <q-btn
              type="submit"
              unelevated
              no-caps
              color="primary"
              class="lesson-button"
              label="Сохранить"
              :loading="saving"
            />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { date, uid, useQuasar } from 'quasar'
import StudentsLoadState from '../components/StudentsLoadState.vue'
import { passingGrade, studentStatus, useStudentsStore } from '../stores/students.js'

const store = useStudentsStore()
const { students, loading, loaded, loadError, saving } = storeToRefs(store)
store.loadStudents()
const $q = useQuasar()
const gradeError = 'Введите число от 0 до 100.'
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
    field: (row) => studentStatus(row.grade),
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
const nameQuery = computed(() => search.value?.trim().toLocaleLowerCase('ru') || '')
const filteredStudents = computed(() =>
  students.value.filter((student) =>
    student.name.toLocaleLowerCase('ru').includes(nameQuery.value),
  ),
)
const selected = ref([])
const pagination = ref({ sortBy: 'grade', descending: true, page: 1, rowsPerPage: 5 })
watch(nameQuery, () => {
  pagination.value.page = 1
})
const editorOpen = ref(false)
const draft = ref({})
const saveError = ref('')
const required = (value) => Boolean(value?.trim()) || 'Заполните поле.'
const gradeRule = (value) => readGrade(value) !== null || gradeError

function readGrade(value) {
  const input = String(value ?? '').trim()
  if (!/^(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(input)) return null
  const grade = Number(input.replace(',', '.'))
  return grade >= 0 && grade <= 100 ? grade : null
}

function openEditor(student) {
  saveError.value = ''
  draft.value = {
    name: '',
    group: '',
    grade: '',
    studyStatus: 'Учится',
    academicLeaveUntil: '',
    ...student,
  }
  editorOpen.value = true
}

async function saveStudent() {
  if (saving.value) return
  saveError.value = ''
  const { id, name, group, grade, studyStatus, academicLeaveUntil } = draft.value
  const details = {
    name: name.trim(),
    group: group.trim(),
    grade: readGrade(grade),
    studyStatus,
    academicLeaveUntil: studyStatus === 'Академический отпуск' ? academicLeaveUntil : null,
  }
  try {
    if (id) {
      await store.updateStudent(id, details)
    } else {
      await store.createStudent({
        ...details,
        id: uid(),
        added: date.formatDate(new Date(), 'YYYY-MM-DD'),
      })
    }
    editorOpen.value = false
    $q.notify({
      type: 'positive',
      message: id ? 'Данные студента обновлены.' : 'Студент добавлен.',
    })
  } catch {
    saveError.value = 'Не удалось сохранить данные. Повторите попытку.'
  }
}

function changeGrade(student, input = String(student.grade)) {
  $q.dialog({
    title: 'Изменить оценку',
    message: `${student.name}. Введите число от 0 до 100.`,
    prompt: {
      model: input,
      type: 'text',
      inputmode: 'decimal',
      'aria-label': 'Оценка',
    },
    cancel: { label: 'Отмена', flat: true, noCaps: true },
    ok: { label: 'Сохранить', noCaps: true },
  }).onOk(async (value) => {
    const grade = readGrade(value)
    if (grade === null) {
      $q.notify({ type: 'negative', message: gradeError })
      return
    }
    try {
      await store.updateStudent(student.id, { grade })
      $q.notify({ type: 'positive', message: 'Оценка обновлена.' })
    } catch {
      $q.notify({ type: 'negative', message: 'Не удалось сохранить оценку. Повторите попытку.' })
      changeGrade(student, value)
    }
  })
}

function confirmDelete(rows) {
  const ids = rows.map((row) => row.id)
  $q.dialog({
    title: rows.length === 1 ? 'Удалить студента?' : 'Удалить выбранных студентов?',
    message: rows.length === 1 ? rows[0].name : `Выбрано записей: ${rows.length}.`,
    cancel: { label: 'Отмена', flat: true, noCaps: true },
    ok: { label: 'Удалить', color: 'negative', noCaps: true },
  }).onOk(async () => {
    try {
      await store.deleteStudents(ids)
      $q.notify({ type: 'positive', message: 'Выбранные записи удалены.' })
    } catch {
      $q.notify({ type: 'negative', message: 'Не удалось завершить удаление. Повторите попытку.' })
    } finally {
      selected.value = selected.value.filter((student) =>
        students.value.some(({ id }) => id === student.id),
      )
    }
  })
}
</script>
