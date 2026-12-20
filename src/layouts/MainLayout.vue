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
import EssentialLink from '../components/EssentialLink.vue'
import { useAuthStore } from '../stores/auth.js'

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
const leftDrawerOpen = ref(false)
const mainContent = ref(null)

function logout() {
  auth.logout()
  router.replace({ name: 'login' })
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
