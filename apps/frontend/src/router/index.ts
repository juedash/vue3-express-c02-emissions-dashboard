import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import Dashboard from '@/views/YearlyDashboard.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: Dashboard,
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router