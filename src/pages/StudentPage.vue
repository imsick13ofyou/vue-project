<template>
  <q-page class="lesson-page lesson-page--narrow">
    <h1 class="lesson-title">
      {{
        loading || loadError || !loaded
          ? 'Карточка студента'
          : (student?.name ?? 'Студент не найден')
      }}
    </h1>

    <q-banner v-if="loading || !loaded" class="lesson-surface" role="status">Загрузка студента…</q-banner>
    <q-banner v-else-if="loadError" class="lesson-surface text-negative" role="alert">
      {{ loadError }}
      <template #action><q-btn flat no-caps label="Повторить" @click="load" /></template>
    </q-banner>
    <template v-else-if="student">
      <q-card flat class="lesson-surface">
        <q-card-section class="q-pa-lg">
          <dl class="student-details q-ma-none" aria-live="polite" aria-atomic="true">
            <div>
              <dt class="lesson-muted">Оценка</dt>
              <dd class="student-grade">{{ student.grade }}</dd>
            </div>
            <div>
              <dt class="lesson-muted">Статус</dt>
              <dd>
                <q-badge
                  :color="student.grade >= passingGrade ? 'positive' : 'negative'"
                  :label="student.performanceStatus"
                />
              </dd>
            </div>
          </dl>
          <q-btn
            unelevated
            no-caps
            color="primary"
            class="lesson-button q-mt-lg"
            label="Повысить оценку на 5"
            :disable="student.grade >= 100"
            :loading="saving"
            @click="increaseGrade"
          />
          <p v-if="saving" class="lesson-muted q-mt-sm q-mb-none" role="status">
            Сохранение изменений…
          </p>
        </q-card-section>
      </q-card>

      <nav class="row wrap q-gutter-sm q-mt-md" aria-label="Соседние карточки">
        <q-btn
          outline
          no-caps
          color="primary"
          class="lesson-button"
          icon="chevron_left"
          label="Предыдущий"
          :disable="!previous || saving"
          :to="previous && studentLocation(previous)"
        />
        <q-btn
          outline
          no-caps
          color="primary"
          class="lesson-button"
          icon-right="chevron_right"
          label="Следующий"
          :disable="!next || saving"
          :to="next && studentLocation(next)"
        />
      </nav>
    </template>

    <q-banner v-else class="lesson-surface text-negative" role="alert">
      Записи с таким идентификатором нет. Через 3 секунды откроется список студентов.
    </q-banner>

    <q-btn
      flat
      no-caps
      color="primary"
      icon="arrow_back"
      class="lesson-button q-mt-md"
      label="Назад к списку"
      @click="router.push('/students')"
    />
  </q-page>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { getStudent, getNeighbors } from '../api/students.js'
import { passingGrade, useStudentsStore } from '../stores/students.js'

const store = useStudentsStore()
const route = useRoute()
const router = useRouter()
const $q = useQuasar()
const student = ref(null)
const previous = ref(null)
const next = ref(null)
const loading = ref(false)
const loaded = ref(false)
const loadError = ref('')
const saving = ref(false)
let revision = 0
let redirectTimer

function studentLocation(id) {
  return { name: 'student', params: { id } }
}

async function load() {
  const current = ++revision
  clearTimeout(redirectTimer)
  loading.value = true
  loadError.value = ''
  student.value = null
  const { search, sortBy, order } = store.query
  try {
    const [row, neighbors] = await Promise.all([
      getStudent(route.params.id), getNeighbors(route.params.id, { search, sortBy, order }).catch((err) => {
        if (err.status === 404) return { previous: null, next: null }
        throw err
      }),
    ])
    if (revision !== current) return
    student.value = row
    previous.value = neighbors.previous
    next.value = neighbors.next
  } catch (err) {
    if (revision !== current) return
    if (err.status === 404 || err.status === 400) redirectTimer = setTimeout(() => router.push('/students'), 3000)
    else loadError.value = err.message
  } finally {
    if (revision === current) { loading.value = false; loaded.value = true }
  }
}

async function increaseGrade() {
  if (saving.value) return
  saving.value = true
  const id = student.value.id
  try {
    await store.increaseGrade(id)
    if (route.params.id === id) await load()
  } catch (err) {
    $q.notify({ type: 'negative', message: err.message })
  } finally {
    saving.value = false
  }
}

watch(() => route.params.id, (id) => { if (id) load() }, { immediate: true })
onUnmounted(() => { revision++; clearTimeout(redirectTimer) })
</script>

<style scoped>
.student-details {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 16px 40px;
}

.student-details dd {
  margin: 4px 0 0;
}

.student-grade {
  font-size: 1.5rem;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

h1 {
  overflow-wrap: anywhere;
}
</style>
