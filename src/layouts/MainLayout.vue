<template>
  <q-layout view="lHh Lpr lFf">
    <q-header bordered class="lesson-header">
      <a class="skip-link" href="#lesson-content" @click.prevent="mainContent.focus()">
        Перейти к содержимому
      </a>
      <q-toolbar>
        <q-btn
          flat
          round
          icon="menu"
          aria-label="Меню навигации"
          aria-controls="lesson-navigation"
          :aria-expanded="leftDrawerOpen"
          @click="leftDrawerOpen = !leftDrawerOpen"
        />
        <q-toolbar-title class="text-weight-bold">Управление студентами</q-toolbar-title>
        <q-btn-dropdown
          flat
          no-caps
          color="primary"
          icon="brightness_6"
          :label="$q.screen.xs ? undefined : 'Тема'"
          :aria-label="`Тема оформления: ${themeOptions.find((option) => option.value === theme).label}`"
        >
          <q-list>
            <q-item
              v-for="option in themeOptions"
              :key="option.value"
              clickable
              v-close-popup
              :active="theme === option.value"
              :aria-current="theme === option.value ? 'true' : undefined"
              active-class="lesson-nav-active"
              @click="theme = option.value"
            >
              <q-item-section>{{ option.label }}</q-item-section>
              <q-item-section side
                ><q-icon v-if="theme === option.value" name="check"
              /></q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
        <div
          v-if="auth.user || route.name !== 'login'"
          class="header-auth row items-center no-wrap q-gutter-xs"
        >
          <template v-if="auth.user">
            <span class="header-user">{{ auth.user.name }}</span>
            <q-btn
              flat
              no-caps
              color="primary"
              class="lesson-button"
              label="Выйти"
              @click="logout"
              :loading="auth.loading"
            />
          </template>
          <q-btn
            v-else
            flat
            no-caps
            color="primary"
            class="lesson-button"
            label="Войти"
            :to="{ name: 'login' }"
          />
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered :width="248">
      <nav id="lesson-navigation" aria-label="Разделы приложения">
        <q-list padding class="q-px-sm">
          <EssentialLink v-for="link in links" :key="link.to" v-bind="link" />
        </q-list>
      </nav>
    </q-drawer>

    <q-page-container>
      <div id="lesson-content" ref="mainContent" tabindex="-1">
        <router-view />
      </div>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import EssentialLink from '../components/EssentialLink.vue'
import { useAuthStore } from '../stores/auth.js'
import { useLocalStorage } from '../composables/useLocalStorage.js'

const links = [
  { label: 'Главная', icon: 'home', to: '/' },
  { label: 'Студенты', icon: 'groups', to: '/students', activeOn: 'student' },
  { label: 'О курсе', icon: 'info_outline', to: '/about' },
  { label: 'Контакты', icon: 'contacts', to: '/contacts' },
  { label: 'Карточка профиля', icon: 'person', to: '/profile' },
  { label: 'Форма регистрации', icon: 'assignment', to: '/registration' },
  { label: 'Курсы', icon: 'school', to: '/courses' },
  { label: 'Каталог книг', icon: 'menu_book', to: '/books' },
]

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const $q = useQuasar()
const themeOptions = [
  { label: 'Светлая', value: 'light' },
  { label: 'Тёмная', value: 'dark' },
  { label: 'Системная', value: 'auto' },
]
const { state: theme } = useLocalStorage('vue-session-10-theme', 'light', (value) =>
  themeOptions.some((option) => option.value === value),
)
watch(theme, (value) => $q.dark.set(value === 'auto' ? 'auto' : value === 'dark'), {
  immediate: true,
})
const leftDrawerOpen = ref(false)
const mainContent = ref(null)

async function logout() {
  if (await auth.logout()) router.replace({ name: 'login' })
  else if (auth.error) $q.notify({ type: 'negative', message: auth.error })
}

watch(
  () => route.path,
  () => mainContent.value?.focus(),
  { flush: 'post' },
)
</script>

<style scoped>
.header-user {
  overflow-wrap: anywhere;
}

@media (max-width: 480px) {
  .lesson-header .q-toolbar {
    flex-wrap: wrap;
  }
  .header-auth {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
