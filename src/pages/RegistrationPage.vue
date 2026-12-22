<template>
  <q-page class="lesson-page lesson-page--narrow">
    <h1 class="lesson-title">Форма регистрации</h1>
    <q-form greedy class="lesson-surface q-pa-lg" @submit="submit" @reset="reset">
      <q-input
        v-model.trim="name"
        outlined
        label="Имя"
        autocomplete="given-name"
        aria-required="true"
        :disable="saving"
        lazy-rules="ondemand"
        :rules="nameRules"
      />
      <q-input
        v-model.trim="email"
        outlined
        label="Электронная почта"
        autocomplete="email"
        inputmode="email"
        aria-required="true"
        :disable="saving"
        lazy-rules="ondemand"
        :rules="emailRules"
      />
      <q-input
        v-model="age"
        outlined
        type="number"
        step="any"
        label="Возраст"
        aria-required="true"
        :disable="saving"
        lazy-rules="ondemand"
        :rules="ageRules"
      />
      <q-toggle :disable="saving" v-model="consent" label="Согласен с условиями" />
      <q-banner v-if="error" class="text-negative" role="alert">{{ error }}</q-banner>
      <div class="row q-gutter-sm q-mt-sm">
        <q-btn
          unelevated
          no-caps
          type="submit"
          class="lesson-button"
          color="primary"
          label="Отправить"
          :disable="!consent || saving"
          :loading="saving"
        />
        <q-btn
          outline
          no-caps
          type="reset"
          :disable="saving"
          class="lesson-button"
          color="primary"
          label="Очистить"
        />
      </div>
    </q-form>

    <div role="status">
      <q-banner v-if="submitted" class="registration-result q-mt-md">
        <template #avatar>
          <q-icon name="check_circle" />
        </template>
        <h2 class="lesson-card-title q-mb-sm">Данные отправлены</h2>
        <dl class="q-ma-none">
          <div>
            <dt>Имя</dt>
            <dd>{{ submitted.name }}</dd>
          </div>
          <div>
            <dt>Электронная почта</dt>
            <dd>{{ submitted.email }}</dd>
          </div>
          <div>
            <dt>Возраст</dt>
            <dd>{{ submitted.age }}</dd>
          </div>
        </dl>
      </q-banner>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { register } from '../api/catalog.js'

const name = ref('')
const email = ref('')
const age = ref('')
const consent = ref(false)
const submitted = ref(null)
const saving = ref(false)
const error = ref('')

const nameRules = [(value) => (value.trim().length > 0 && value.trim().length <= 255) || 'Введите от 1 до 255 символов']
const emailRules = [
  (value) =>
    value.length <= 254 && /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value) || 'Введите адрес в формате имя@домен.ру',
]
const ageRules = [
  (value) => (Number.isInteger(Number(value)) && Number(value) >= 18 && Number(value) <= 100) || 'Введите возраст от 18 до 100 лет',
]

async function submit() {
  if (!consent.value || saving.value) return
  saving.value = true
  error.value = ''
  submitted.value = null
  try {
    submitted.value = await register({ name: name.value, email: email.value, age: Number(age.value), consent: true })
  } catch (err) { error.value = err.message }
  finally { saving.value = false }
}

function reset() {
  if (saving.value) return
  error.value = ''
  name.value = ''
  email.value = ''
  age.value = ''
  consent.value = false
  submitted.value = null
}
</script>

<style scoped lang="scss">
.registration-result {
  background: var(--green-light);
  color: var(--green);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.registration-result dd {
  margin: 0 0 8px;
  color: var(--text);
  overflow-wrap: anywhere;
}
</style>
