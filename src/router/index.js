import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/proyecto/:id',
    name: 'project-detail',
    component: () => import('../views/ProjectDetail.vue')
  },
  {
    path: '/estudio',
    name: 'study',
    component: () => import('../views/StudyView.vue')
  },
  { 
    path: '/contacto', 
    name: 'contact', 
    component: () => import('../views/ContactView.vue') 
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  }
})

export default router