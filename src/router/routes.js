const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../pages/IndexPage.vue'),
        meta: { requiresAuth: true },
      },
      { path: 'login', name: 'login', component: () => import('../pages/LoginPage.vue') },
      { path: 'about', name: 'about', component: () => import('../pages/AboutPage.vue') },
      { path: 'second', component: () => import('../pages/SecondPage.vue') },
      { path: 'contacts', component: () => import('../pages/ContactsPage.vue') },
      { path: 'profile', component: () => import('../pages/ProfilePage.vue') },
      { path: 'registration', component: () => import('../pages/RegistrationPage.vue') },
      { path: 'courses', component: () => import('../pages/CoursesPage.vue') },
      { path: 'students', name: 'students', component: () => import('../pages/StudentsPage.vue') },
      {
        path: 'students/:id',
        name: 'student',
        component: () => import('../pages/StudentPage.vue'),
      },
      { path: 'books', component: () => import('../pages/BooksPage.vue') },
      { path: ':catchAll(.*)*', component: () => import('../pages/ErrorNotFound.vue') },
    ],
  },
]

export default routes
