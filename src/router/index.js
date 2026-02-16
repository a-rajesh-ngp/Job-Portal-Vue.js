import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import AdminJobs from '../views/admin/AdminJobs.vue'
import Jobs from '../views/Jobs.vue'
import MyApplications from '../views/MyApplications.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: 'login'
    },
    {
      path: '/login',
      component: Login
    },
    {
      path: '/admin/jobs',
      component: AdminJobs
    },
    {
      path: '/jobs',
      component: Jobs
    },
    {
      path: '/applications',
      component: MyApplications
    }
  ],
})

export default router
