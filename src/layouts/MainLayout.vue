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
import { useRoute } from 'vue-router'
import EssentialLink from '../components/EssentialLink.vue'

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
const leftDrawerOpen = ref(false)
const mainContent = ref(null)

watch(
  () => route.path,
  () => mainContent.value?.focus(),
  { flush: 'post' },
)
</script>
