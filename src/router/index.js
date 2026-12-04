import {
  createRouter,
  createWebHashHistory
} from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import JogoDetailView from '@/views/JogoDetailView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const router = createRouter({
  history: createWebHashHistory(),

  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/jogos/:id',
      name: 'jogo',
      component: JogoDetailView,
      props: true
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView
    }
  ],

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      const header = document.querySelector('.site-header')

      return {
        el: to.hash,
        top: (header?.offsetHeight || 90) + 15,
        behavior: 'smooth'
      }
    }

    return {
      top: 0
    }
  }
})

export default router