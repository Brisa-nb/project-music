
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import EventsView from '../views/EventsView.vue'
import ShopView from '../views/ShopView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import AccountView from '../views/AccountView.vue'
import AdminEventsView from '../views/AdminEventsView.vue'

import { useAuth } from '../composables/useAuth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'inicio',
      component: HomeView
    },
    {
      path: '/eventos',
      name: 'eventos',
      component: EventsView
    },
    {
      path: '/tienda',
      name: 'tienda',
      component: ShopView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/registro',
      name: 'registro',
      component: RegisterView
    },
    {
      path: '/cuenta',
      name: 'cuenta',
      component: AccountView,
      meta: { requiresAuth: true }
    },
    {
      path: '/admin/eventos',
      name: 'admin-eventos',
      component: AdminEventsView,
      meta: {
        requiresAuth: true,
        requiresAdmin: true
      }
    }
  ]
})

router.beforeEach((to) => {
  const { estaAutenticado, esAdmin } = useAuth()

  if (to.meta.requiresAuth && !estaAutenticado.value) {
    return { name: 'login' }
  }
  

  if (to.meta.requiresAdmin && !esAdmin.value) {
    return { name: 'inicio' }
  }
})

export default router
