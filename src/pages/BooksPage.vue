<template>
  <q-page class="lesson-page">
    <h1 class="lesson-title">Каталог книг</h1>
    <q-banner v-if="error" class="lesson-surface text-negative q-mb-md" role="status">
      {{ error }}
      <template #action><q-btn flat no-caps label="Повторить" @click="load" /></template>
    </q-banner>
    <q-table
      class="lesson-surface catalog-table"
      flat
      row-key="id"
      :rows="books"
      :columns="columns"
      :loading="loading || saving"
      :no-data-label="search ? 'Книги не найдены. Измените запрос.' : 'Каталог пуст. Добавьте первую книгу.'"
      no-results-label="Книги не найдены. Измените запрос."
    >
      <template #top>
        <q-input
          v-model="search"
          :debounce="300"
          class="catalog-search"
          dense
          outlined
          clearable
          label="Поиск по названию и жанру"
          maxlength="255"
        >
          <template #prepend><q-icon name="search" /></template>
        </q-input>
        <q-btn
          unelevated
          no-caps
          color="primary"
          icon="add"
          class="lesson-button"
          label="Добавить книгу"
          @click="openEditor"
          :disable="saving"
        />
      </template>
      <template #body-cell-read="cell">
        <q-td :props="cell">
          <q-checkbox
            :model-value="cell.row.read"
            :disable="saving || loading"
            @update:model-value="toggleRead(cell.row, $event)"
            color="primary"
            :aria-label="`Прочитана: ${cell.row.title}`"
          />
        </q-td>
      </template>
      <template #body-cell-actions="cell">
        <q-td :props="cell">
          <q-btn
            flat
            round
            icon="delete_outline"
            class="row-action"
            color="negative"
            title="Удалить"
            :aria-label="`Удалить: ${cell.row.title}`"
            @click="confirmDelete(cell.row)"
            :disable="saving || loading"
          />
        </q-td>
      </template>
    </q-table>

    <q-dialog
      v-model="editorOpen"
      :persistent="saving"
      aria-labelledby="book-dialog-title"
      transition-show="fade"
      transition-hide="fade"
      :transition-duration="160"
    >
      <q-card class="lesson-surface catalog-dialog">
        <q-card-section>
          <h2 id="book-dialog-title" class="lesson-card-title">Добавить книгу</h2>
        </q-card-section>
        <q-form greedy @submit="addBook">
          <q-card-section class="q-pt-none">
            <q-input
              v-model="draft.title"
              autofocus
              outlined
              label="Название"
              aria-required="true"
              :rules="[required]"
            />
            <q-input
              v-model="draft.genre"
              outlined
              label="Жанр"
              aria-required="true"
              :rules="[required]"
            />
            <q-input
              v-model="draft.pages"
              outlined
              label="Количество страниц"
              inputmode="numeric"
              aria-required="true"
              :rules="[pageRule]"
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
              :disable="saving"
            />
            <q-btn
              type="submit"
              unelevated
              no-caps
              color="primary"
              class="lesson-button"
              label="Добавить"
              :loading="saving"
            />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'
import { useQuasar } from 'quasar'
import { getBooks, createBook, updateBook, deleteBook } from '../api/catalog.js'

const $q = useQuasar()
const books = ref([])
const search = ref('')
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const editorOpen = ref(false)
const draft = ref({})
let revision = 0
const columns = [
  { name: 'title', label: 'Название', field: 'title', align: 'left', classes: 'catalog-text-cell' },
  { name: 'genre', label: 'Жанр', field: 'genre', align: 'left', classes: 'catalog-text-cell' },
  { name: 'pages', label: 'Страниц', field: 'pages', align: 'right' },
  { name: 'read', label: 'Прочитана', field: 'read', align: 'center' },
  { name: 'actions', label: 'Действия', field: 'id', align: 'center' },
]
const required = (value) => (Boolean(value?.trim()) && value.trim().length <= 255) || 'Введите от 1 до 255 символов.'
const pageRule = (value) =>
  (Number.isInteger(Number(value)) && Number(value) > 0 && Number(value) <= 2147483647) ||
  'Введите целое число от 1 до 2147483647.'

async function load() {
  const current = ++revision
  loading.value = true
  error.value = ''
  try {
    const rows = await getBooks(search.value?.trim() || '')
    if (revision === current) books.value = rows
  } catch (err) {
    if (revision === current) error.value = err.message
  } finally {
    if (revision === current) loading.value = false
  }
}
watch(search, load, { immediate: true })
onUnmounted(() => { revision++ })

async function mutate(action, message) {
  if (saving.value) return false
  saving.value = true
  try {
    await action()
    await load()
    $q.notify({ type: 'positive', message })
    return true
  } catch (err) {
    $q.notify({ type: 'negative', message: err.message })
    return false
  } finally { saving.value = false }
}

function openEditor() {
  draft.value = { title: '', genre: '', pages: '' }
  editorOpen.value = true
}

async function addBook() {
  const { title, genre, pages } = draft.value
  if (await mutate(() => createBook({ title: title.trim(), genre: genre.trim(), pages: Number(pages), read: false }), 'Книга добавлена.')) editorOpen.value = false
}

function toggleRead(book, read) {
  return mutate(() => updateBook(book.id, { read }), 'Статус обновлён.')
}

function confirmDelete(book) {
  $q.dialog({
    title: 'Удалить книгу?',
    message: book.title,
    cancel: { label: 'Отмена', flat: true, noCaps: true },
    ok: { label: 'Удалить', color: 'negative', noCaps: true },
  }).onOk(() => mutate(() => deleteBook(book.id), 'Книга удалена.'))
}
</script>
