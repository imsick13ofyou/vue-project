<template>
  <q-page class="lesson-page">
    <h1 class="lesson-title">Каталог книг</h1>
    <q-banner v-if="storageError" class="lesson-surface text-negative q-mb-md" role="status">
      Не удалось прочитать или сохранить каталог в браузере.
    </q-banner>
    <q-table
      class="lesson-surface catalog-table"
      flat
      row-key="id"
      :rows="books"
      :columns="columns"
      :filter="search?.trim() || ''"
      :filter-method="filterBooks"
      no-data-label="Каталог пуст. Добавьте первую книгу."
      no-results-label="Книги не найдены. Измените запрос."
    >
      <template #top>
        <q-input
          v-model="search"
          class="catalog-search"
          dense
          outlined
          clearable
          label="Поиск по названию и жанру"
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
        />
      </template>
      <template #body-cell-read="cell">
        <q-td :props="cell">
          <q-checkbox
            v-model="cell.row.read"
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
          />
        </q-td>
      </template>
    </q-table>

    <q-dialog
      v-model="editorOpen"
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
            />
            <q-btn
              type="submit"
              unelevated
              no-caps
              color="primary"
              class="lesson-button"
              label="Добавить"
            />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { uid, useQuasar } from 'quasar'
import { useLocalStorage } from '../composables/useLocalStorage.js'

const $q = useQuasar()
const initialBooks = [
  { id: '1', title: 'Маленький принц', genre: 'Сказка', pages: 96, read: true },
  { id: '2', title: 'Пикник на обочине', genre: 'Фантастика', pages: 192, read: false },
  { id: '3', title: 'Записки охотника', genre: 'Рассказы', pages: 288, read: false },
]
const { state: books, storageError } = useLocalStorage(
  'vue-session-5-books',
  initialBooks,
  (value) =>
    Array.isArray(value) &&
    value.every(
      (row) =>
        typeof row?.id === 'string' &&
        typeof row.title === 'string' &&
        typeof row.genre === 'string' &&
        Number.isSafeInteger(row.pages) &&
        row.pages > 0 &&
        typeof row.read === 'boolean',
    ),
)
const columns = [
  { name: 'title', label: 'Название', field: 'title', align: 'left', classes: 'catalog-text-cell' },
  { name: 'genre', label: 'Жанр', field: 'genre', align: 'left', classes: 'catalog-text-cell' },
  { name: 'pages', label: 'Страниц', field: 'pages', align: 'right' },
  { name: 'read', label: 'Прочитана', field: 'read', align: 'center' },
  { name: 'actions', label: 'Действия', field: 'id', align: 'center' },
]
const search = ref('')
const editorOpen = ref(false)
const draft = ref({})
const required = (value) => Boolean(value?.trim()) || 'Заполните поле.'
const pageRule = (value) =>
  (/^\d+$/.test(value?.trim()) && Number.isSafeInteger(Number(value)) && Number(value) > 0) ||
  'Введите целое число больше нуля.'

function filterBooks(rows, terms) {
  const query = terms.toLowerCase()
  return rows.filter(
    ({ title, genre }) =>
      title.toLowerCase().includes(query) || genre.toLowerCase().includes(query),
  )
}

function openEditor() {
  draft.value = { title: '', genre: '', pages: '' }
  editorOpen.value = true
}

function addBook() {
  const { title, genre, pages } = draft.value
  books.value.push({
    id: uid(),
    title: title.trim(),
    genre: genre.trim(),
    pages: Number(pages),
    read: false,
  })
  editorOpen.value = false
  $q.notify({ type: 'positive', message: 'Книга добавлена.' })
}

function confirmDelete(book) {
  $q.dialog({
    title: 'Удалить книгу?',
    message: book.title,
    cancel: { label: 'Отмена', flat: true, noCaps: true },
    ok: { label: 'Удалить', color: 'negative', noCaps: true },
  }).onOk(() => {
    books.value = books.value.filter((row) => row.id !== book.id)
    $q.notify({ type: 'positive', message: 'Книга удалена.' })
  })
}
</script>
