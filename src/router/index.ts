import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name:'Home',
      component:() => import('../views/HomeView.vue')
    },
    {
      path:'/login',
      name:'Login',
      component:() => import('../views/LoginView.vue')
    },
    {
      path:'/guests',
      name:'Guests',
      component:() => import('../views/GuestView.vue')
    },
    {
      path:'/users',
      name:'Users',
      component:() => import('../views/UsersView.vue')
    }
  ],
})

export default router
