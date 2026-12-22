import { defineRouter } from '#q-app/wrappers'
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router'

import routes from './routes.js'
import { watch } from 'vue'
import { onUnauthorized } from '../api/client.js'
import { useStudentsStore } from '../stores/students.js'
import { useAuthStore } from '../stores/auth.js'

/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Router instance.
 */

export default defineRouter(({ store }) => {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,

    // Leave this as is and make changes in quasar.conf.js instead!
    // quasar.conf.js -> build -> vueRouterMode
    // quasar.conf.js -> build -> publicPath
    history: createHistory(process.env.VUE_ROUTER_BASE),
  })

  const auth = useAuthStore(store)
  watch(() => auth.user?.id, () => useStudentsStore(store).reset(), { flush: 'sync' })
  onUnauthorized(() => {
    auth.clear()
    const current = Router.currentRoute.value
    if (current.meta.requiresAuth) Router.replace({ name: 'login', query: { redirect: current.fullPath } })
  })
  Router.beforeEach(async (to) => {
    await auth.restore()
    if (to.meta.requiresAuth && !auth.user) {
      return { name: 'login', query: { redirect: to.fullPath } }
    }
  })

  return Router
})
