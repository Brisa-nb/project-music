
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import EventsView from '../views/EventsView.vue'
import ShopView from '../views/ShopView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import AccountView from '../views/AccountView.vue'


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
    }
  ]
})

router.beforeEach((to) => {
  const { estaAutenticado } = useAuth()

  if (to.meta.requiresAuth && !estaAutenticado.value) {
    return { name: 'login' }
  }
})

export default router
