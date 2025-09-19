import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AgentsView from '../views/AgentsView.vue'
import WeaponsView from '../views/WeaponsView.vue'
import WeaponDetailView from '@/views/WeaponDetailView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/agents',
      name: 'agents',
      component: AgentsView,
    },
    {
      path: '/weapons',
      name: 'weapons',
      component: WeaponsView,
    },
    {
      path: '/weapon/details/:uuid',
      name: 'weapon-details',
      component: WeaponDetailView,
    },
  ],
})

export default router
