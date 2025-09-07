import { createRouter, createWebHashHistory } from 'vue-router' //這邊要用"createWebHashHistory"比較保險

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/home',
      name: 'home',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegisterView.vue'),
    },
    {
      path: '/',
      name: 'todo',
      component: () => import('../views/TodoView.vue'),
    },
  ],
})

export default router
