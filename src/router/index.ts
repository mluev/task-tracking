import { createMemoryHistory, createRouter } from 'vue-router'

import Analytics from '@/views/AnalyticsPage.vue'
import Tasks from '@/views/TasksPage.vue'

const routes = [
  { path: '/', component: Analytics },
  { path: '/tasks', component: Tasks },
]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})
