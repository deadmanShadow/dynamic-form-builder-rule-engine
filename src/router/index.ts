import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/HomeView.vue'
import FormBuilder from '../pages/FormBuilder.vue'
import FormPreview from '../pages/FormPreview.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/builder',
      name: 'form-builder',
      component: FormBuilder,
    },
    {
      path: '/preview',
      name: 'form-preview',
      component: FormPreview,
    },
  ],
})

export default router
