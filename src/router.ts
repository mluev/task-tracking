import { createMemoryHistory, createRouter } from 'vue-router'

import Analytics from '@/pages/AnalyticsPage.vue'
import Tasks from '@/pages/TasksPage.vue'

const routes = [
  { path: '/', component: Analytics },
  { path: '/tasks', component: Tasks },
]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})
