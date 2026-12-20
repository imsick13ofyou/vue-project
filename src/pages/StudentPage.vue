<template>
  <q-page class="lesson-page lesson-page--narrow">
    <h1 class="lesson-title">{{ student?.name ?? 'Студент не найден' }}</h1>

    <template v-if="student">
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
                  :label="studentStatus(student.grade)"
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
            @click="studentsStore.increaseGrade(student.id)"
          />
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
          :disable="!previous"
          :to="previous && studentLocation(previous)"
        />
        <q-btn
          outline
          no-caps
          color="primary"
          class="lesson-button"
          icon-right="chevron_right"
          label="Следующий"
          :disable="!next"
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
import { computed, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { passingGrade, studentStatus, useStudentsStore } from '../stores/students.js'

const studentsStore = useStudentsStore()
const { students } = storeToRefs(studentsStore)
const route = useRoute()
const router = useRouter()
const studentId = computed(() => route.params.id)
const studentIndex = computed(() => students.value.findIndex(({ id }) => id === studentId.value))
const student = computed(() => students.value[studentIndex.value])
const previous = computed(() => student.value && students.value[studentIndex.value - 1])
const next = computed(() => student.value && students.value[studentIndex.value + 1])

function studentLocation({ id }) {
  return { name: 'student', params: { id } }
}

watch(
  [() => route.fullPath, student],
  ([, currentStudent], _, onCleanup) => {
    if (route.name === 'student' && !currentStudent) {
      const redirectTimer = setTimeout(() => router.push('/students'), 3000)
      onCleanup(() => clearTimeout(redirectTimer))
    }
  },
  { immediate: true },
)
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
