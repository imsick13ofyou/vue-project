const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/IndexPage.vue') },
      { path: 'second', component: () => import('@/pages/SecondPage.vue') },
      { path: 'contacts', component: () => import('@/pages/ContactsPage.vue') },
      { path: 'profile', component: () => import('@/pages/ProfilePage.vue') },
      { path: 'registration', component: () => import('@/pages/RegistrationPage.vue') },
      { path: 'courses', component: () => import('@/pages/CoursesPage.vue') },
      { path: 'students', component: () => import('@/pages/StudentsPage.vue') },
      { path: 'books', component: () => import('@/pages/BooksPage.vue') },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
]

export default routes
