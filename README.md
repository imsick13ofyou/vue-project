# Quasar App (vue-quasar)

Практические упражнения занятия 5 (раздел 12) доступны в боковом меню.

- **Студенты** (`/#/students`). Поиск, сортировка, выбор строк, добавление, редактирование и удаление. Оценку можно изменить кнопкой со звездой. Проходной балл — 60.
- **Каталог книг** (`/#/books`). Поиск по названию и жанру, добавление и удаление книг, отметка о прочтении.

Оба списка сохраняются в браузере в разных ключах `localStorage`.

## Install the dependencies

```bash
pnpm install
# or: yarn/npm/bun install
```

### Start the app in development mode (HMR, error reporting, etc.)

```bash
quasar dev
```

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

### Customize the configuration

See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-file).
