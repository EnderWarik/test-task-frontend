import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'selection',
      component: () => import('@/modules/selection/SelectionPage.vue'),
    },
  ],
})

export default router
