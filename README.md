# Quasar App (vue-quasar)

Самостоятельная работа занятия 7 (раздел 14) использует Pinia для общего списка студентов. На главной отображаются количество не сдавших и лучший студент, а в карточке можно повысить оценку на 5 баллов (до 100). Изменения сохраняются в прежнем ключе `localStorage`.

Практические упражнения и домашнее задание занятия 6 (разделы 3–8) используют Vue Router 4 и общий шаблон Quasar.

- **Главная** (`/`). Имена студентов ведут к их карточкам.
- **О курсе** (`/about`). Краткое описание учебного проекта.
- **Студенты** (`/students`). Поиск по имени, сортировка, выбор строк, добавление, редактирование и удаление. Оценку можно изменить кнопкой со звездой. Проходной балл — 60.
- **Карточка студента** (`/students/:id`). Статус и переходы по порядку исходного списка. Если запись не найдена, через 3 секунды открывается список студентов.
- **Каталог книг** (`/books`). Поиск по названию и жанру, добавление и удаление книг, отметка о прочтении.

Оба списка сохраняются в браузере в разных ключах `localStorage`.

## Install the dependencies

```bash
pnpm install
# or: yarn/npm/bun install
```

### Start the app in development mode (HMR, error reporting, etc.)

```bash
npm run dev
```

После переключения ветки или обновления зависимостей остановите старый dev-сервер и запустите команду снова. Открывайте адрес `App URL` из вывода нового процесса.

### Format & Lint the files

```bash
pnpm run lint
# or: yarn/npm/bun run lint
```

...or just check formatting & linting:

```bash
pnpm run lint:check
# or: yarn/npm/bun run lint:check
```

### Build the app for production

```bash
quasar build
```

Для прямых URL и обновления страниц сервер должен отдавать `dist/spa/index.html` по маршрутам приложения. Для локального предпросмотра выполните `npx vite preview --outDir dist/spa`.

### Customize the configuration

See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-file).
