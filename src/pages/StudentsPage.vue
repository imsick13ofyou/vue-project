<template>
  <q-page class="lesson-page">
    <h1 class="lesson-title">Студенты</h1>
    <StudentsLoadState v-if="loadError || !loaded" />
    <q-table
      v-else
      v-model:pagination="pagination"
      v-model:selected="selected"
      class="lesson-surface catalog-table"
      flat
      row-key="id"
      :rows="students"
      @request="onRequest"
      :columns="columns"
      :grid="$q.screen.lt.md"
      :card-container-class="$q.screen.xs ? 'student-list' : 'student-cards'"
      :loading="loading || (saving && !editorOpen)"
      loading-label="Выполняется запрос…"
      :rows-per-page-options="[5, 10, 20, 50, 100]"
      selection="multiple"
      :no-data-label="
        search ? 'Студенты не найдены. Измените запрос.' : 'Список студентов пуст.'
      "
    >
      <template #loading>
        <q-inner-loading
          :showing="loading || (saving && !editorOpen)"
          color="primary"
          label="Выполняется запрос…"
          role="status"
        />
      </template>
      <template #top>
        <q-input
          v-model="search"
          :debounce="300"
          class="catalog-search"
          dense
          outlined
          clearable
          label="Поиск по имени"
          maxlength="255"
        >
          <template #prepend><q-icon name="search" /></template>
        </q-input>
        <div v-if="$q.screen.lt.md" class="row items-center no-wrap mobile-sort">
          <q-select
            :model-value="pagination.sortBy"
            @update:model-value="value => onRequest({ pagination: { ...pagination, sortBy: value, page: 1 } })"
            dense
            outlined
            emit-value
            map-options
            label="Сортировка"
            :options="sortOptions"
            class="col"
          />
          <q-btn
            flat
            round
            color="primary"
            class="lesson-button"
            :icon="pagination.descending ? 'arrow_downward' : 'arrow_upward'"
            :aria-label="
              pagination.descending ? 'Сортировка по убыванию' : 'Сортировка по возрастанию'
            "
            @click="onRequest({ pagination: { ...pagination, descending: !pagination.descending, page: 1 } })"
          />
        </div>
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
          <StudentRowActions
            :student="cell.row"
            :saving="saving"
            @grade="changeGrade"
            @edit="openEditor"
            @remove="confirmDelete([$event])"
          />
        </q-td>
      </template>
      <template #item="cell">
        <q-list v-if="$q.screen.xs" class="col-12 student-list-row">
          <q-item class="column">
            <div class="row items-center no-wrap">
              <q-item-section>
                <q-item-label class="text-weight-medium">{{ cell.row.name }}</q-item-label>
                <q-item-label caption
                  >{{ cell.row.group }} ·
                  {{ date.formatDate(cell.row.added, 'DD.MM.YYYY') }}</q-item-label
                >
              </q-item-section>
              <q-checkbox
                v-model="cell.selected"
                :aria-label="`Выбрать: ${cell.row.name}`"
                :disable="saving"
              />
            </div>
            <div class="row items-center q-gutter-sm q-mb-xs">
              <q-badge class="lesson-badge">Оценка: {{ cell.row.grade }}</q-badge>
              <q-badge
                :color="cell.row.grade >= passingGrade ? 'positive' : 'negative'"
                :label="cell.row.performanceStatus"
              />
            </div>
            <StudentRowActions
              :student="cell.row"
              :saving="saving"
              @grade="changeGrade"
              @edit="openEditor"
              @remove="confirmDelete([$event])"
            />
          </q-item>
        </q-list>
        <div v-else class="col-12 col-sm-6 q-pa-sm">
          <q-card flat class="lesson-surface student-card">
            <q-card-section class="row items-start no-wrap q-pb-sm">
              <div class="col">
                <h2 class="lesson-card-title">{{ cell.row.name }}</h2>
                <div class="lesson-muted">{{ cell.row.group }}</div>
                <div class="lesson-muted text-caption">
                  Добавлен: {{ date.formatDate(cell.row.added, 'DD.MM.YYYY') }}
                </div>
              </div>
              <q-checkbox
                v-model="cell.selected"
                :aria-label="`Выбрать: ${cell.row.name}`"
                :disable="saving"
              />
            </q-card-section>
            <q-card-section class="row items-center q-gutter-sm q-pt-none">
              <q-badge class="lesson-badge">Оценка: {{ cell.row.grade }}</q-badge>
              <q-badge
                :color="cell.row.grade >= passingGrade ? 'positive' : 'negative'"
                :label="cell.row.performanceStatus"
              />
            </q-card-section>
            <q-separator />
            <q-card-actions>
              <StudentRowActions
                :student="cell.row"
                :saving="saving"
                @grade="changeGrade"
                @edit="openEditor"
                @remove="confirmDelete([$event])"
              />
            </q-card-actions>
          </q-card>
        </div>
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
      <q-card class="lesson-surface catalog-dialog student-dialog">
        <q-card-section>
          <h2 id="student-dialog-title" class="lesson-card-title">
            {{ draft.id ? 'Редактировать студента' : 'Добавить студента' }}
          </h2>
        </q-card-section>
        <q-stepper
          v-model="step"
          flat
          :vertical="$q.screen.xs"
          alternative-labels
          class="student-stepper"
        >
          <q-step :name="1" title="Личные данные" prefix="1" :done="step > 1">
            <q-form ref="stepForm" greedy @submit="step = 2">
              <q-input
                v-model="draft.name"
                autofocus
                outlined
                label="Имя и фамилия"
                aria-required="true"
                :rules="[required]"
                :disable="saving"
              />
            </q-form>
          </q-step>
          <q-step :name="2" title="Учебные данные" prefix="2" :done="step > 2">
            <q-form ref="stepForm" greedy @submit="step = 3">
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
                label="Дата окончания отпуска"
                aria-required="true"
                :rules="[leaveDateRule]"
                :disable="saving"
              />
            </q-form>
          </q-step>
          <q-step :name="3" title="Подтверждение" prefix="3">
            <dl class="student-confirmation q-ma-none">
              <dt class="lesson-muted">Имя и фамилия</dt>
              <dd>{{ draft.name }}</dd>
              <dt class="lesson-muted">Группа</dt>
              <dd>{{ draft.group }}</dd>
              <dt class="lesson-muted">Оценка</dt>
              <dd>{{ readGrade(draft.grade) }}</dd>
              <dt class="lesson-muted">Статус обучения</dt>
              <dd>{{ draft.studyStatus }}</dd>
              <template v-if="draft.studyStatus === 'Академический отпуск'">
                <dt class="lesson-muted">Дата окончания отпуска</dt>
                <dd>{{ date.formatDate(draft.academicLeaveUntil, 'DD.MM.YYYY') }}</dd>
              </template>
            </dl>
            <q-banner v-if="saveError" class="text-negative q-mt-md" role="alert">{{
              saveError
            }}</q-banner>
            <p v-if="saving" class="lesson-muted q-mb-none" role="status">Сохранение данных…</p>
          </q-step>
        </q-stepper>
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
            v-if="step > 1"
            flat
            no-caps
            color="primary"
            class="lesson-button"
            label="Назад"
            :disable="saving"
            @click="step--"
          />
          <q-btn
            v-if="step < 3"
            unelevated
            no-caps
            color="primary"
            class="lesson-button"
            label="Далее"
            @click="stepForm?.submit()"
          />
          <q-btn
            v-else
            unelevated
            no-caps
            color="primary"
            class="lesson-button"
            label="Сохранить"
            :loading="saving"
            @click="saveStudent"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { date, useQuasar } from 'quasar'
import StudentsLoadState from '../components/StudentsLoadState.vue'
import StudentRowActions from '../components/StudentRowActions.vue'
import { passingGrade, useStudentsStore } from '../stores/students.js'

const store = useStudentsStore()
const { students, loading, loaded, loadError, saving, total, query } = storeToRefs(store)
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
    field: 'performanceStatus',
    align: 'left',
  },
  {
    name: 'added',
    label: 'Добавлен',
    field: 'added',
    align: 'left',
    format: (value) => date.formatDate(value, 'DD.MM.YYYY'),
  },
  { name: 'actions', label: 'Действия', field: 'id', align: 'right' },
]
const sortOptions = columns
  .filter((column) => column.sortable)
  .map((column) => ({ label: column.label, value: column.name }))

const search = ref(query.value.search)
const selected = ref([])
const pagination = ref({
  sortBy: query.value.sortBy, descending: query.value.order === 'desc',
  page: query.value.page, rowsPerPage: query.value.limit, rowsNumber: total.value,
})
function onRequest({ pagination: next }) {
  pagination.value = { ...next, sortBy: next.sortBy || 'name' }
  selected.value = []
  store.loadStudents({
    search: search.value?.trim() || '', sortBy: pagination.value.sortBy,
    order: pagination.value.descending ? 'desc' : 'asc',
    page: next.page, limit: next.rowsPerPage,
  })
}
watch(search, () => onRequest({ pagination: { ...pagination.value, page: 1 } }))
watch([total, query], () => {
  pagination.value = { ...pagination.value, rowsNumber: total.value, page: query.value.page }
})
onRequest({ pagination: pagination.value })
const editorOpen = ref(false)
const step = ref(1)
const stepForm = ref(null)
const draft = ref({})
let originalStudent = null
const saveError = ref('')
const required = (value) => (Boolean(value?.trim()) && value.trim().length <= 255) || 'Введите от 1 до 255 символов.'
const gradeRule = (value) => readGrade(value) !== null || gradeError
const leaveDateRule = (value) => (/^\d{4}-\d{2}-\d{2}$/.test(value) && !value.startsWith('0000') && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value) || 'Укажите корректную дату окончания отпуска.'

function readGrade(value) {
  const input = String(value ?? '').trim()
  if (!/^(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(input)) return null
  const grade = Number(input.replace(',', '.'))
  return grade >= 0 && grade <= 100 ? grade : null
}

function openEditor(student) {
  originalStudent = student ? { ...student } : null
  step.value = 1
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
  if (saving.value || step.value !== 3) return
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
      const original = originalStudent
      const changes = Object.fromEntries(Object.entries(details).filter(([key, value]) => original?.[key] !== value))
      if (Object.keys(changes).length) await store.updateStudent(id, changes)
    } else {
      await store.createStudent(details)
    }
    editorOpen.value = false
    $q.notify({
      type: 'positive',
      message: id ? 'Данные студента обновлены.' : 'Студент добавлен.',
    })
  } catch (err) {
    saveError.value = err.message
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
    } catch (err) {
      $q.notify({ type: 'negative', message: err.message })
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
      const result = await store.deleteStudents(ids)
      $q.notify({ type: 'positive', message: `Удалено записей: ${result?.deleted ?? 1}.` })
    } catch (err) {
      $q.notify({ type: 'negative', message: err.message })
    } finally {
      selected.value = selected.value.filter((student) =>
        students.value.some(({ id }) => id === student.id),
      )
    }
  })
}
</script>

<style scoped>
.mobile-sort {
  flex: 1 1 14rem;
  max-width: 24rem;
  gap: 4px;
}
.student-list-row + .student-list-row {
  border-top: 1px solid var(--border);
}
.student-list-row :deep(.student-actions .lesson-button) {
  padding-inline: 8px;
}
.student-list-row,
.student-card {
  overflow-wrap: anywhere;
}
.student-card {
  height: 100%;
}
.student-dialog {
  width: 640px;
  max-width: 100%;
}
.student-confirmation dd {
  margin: 2px 0 12px;
  overflow-wrap: anywhere;
  font-weight: 600;
}
.student-stepper {
  background: var(--surface);
}
@media (max-width: 599px) {
  .student-stepper {
    padding-block: 0;
  }
  .student-stepper :deep(.q-stepper__tab--vertical .q-stepper__dot::before),
  .student-stepper :deep(.q-stepper__tab--vertical .q-stepper__dot::after) {
    display: none;
  }
  .student-stepper :deep(.q-stepper__step-inner--vertical) {
    padding: 0 16px 16px;
  }
}
</style>
