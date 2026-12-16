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
        lazy-rules="ondemand"
        :rules="ageRules"
      />
      <q-toggle v-model="consent" label="Согласен с условиями" />
      <div class="row q-gutter-sm q-mt-sm">
        <q-btn
          unelevated
          no-caps
          type="submit"
          class="lesson-button"
          color="primary"
          label="Отправить"
          :disable="!consent"
        />
        <q-btn
          outline
          no-caps
          type="reset"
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

const name = ref('')
const email = ref('')
const age = ref('')
const consent = ref(false)
const submitted = ref(null)

const nameRules = [(value) => value.trim().length >= 2 || 'Введите не менее двух символов']
const emailRules = [
  (value) =>
    /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value) || 'Введите адрес в формате имя@домен.ру',
]
const ageRules = [
  (value) => (Number(value) >= 18 && Number(value) <= 100) || 'Введите возраст от 18 до 100 лет',
]

function submit() {
  if (consent.value) {
    submitted.value = { name: name.value, email: email.value, age: Number(age.value) }
  }
}

function reset() {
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
