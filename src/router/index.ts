import { createRouter, createWebHistory } from 'vue-router'

import DefaultLayout from '@/layouts/DefaultLayout.vue'

import { defineAsyncComponent } from 'vue'
import { isValidCityRouteSlug } from '@/utils/url'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: DefaultLayout,
      children: [
        {
          path: '',
          redirect:'/train-tickets',
          name: 'home',
        },
        {
          path: 'train-tickets/:slug?',
          name: 'train-tickets',
          component:() => import('@/pages/train-tickets/indexPage.vue'),
          beforeEnter: (to)=>{
            const slug = to.params?.slug as string
            if(slug){
              const isValid = isValidCityRouteSlug(slug)
              if(!isValid){
                return {
                  name:'not-found'
                }
              }
            }
          }
       
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: defineAsyncComponent(()=>import('@/pages/notfoundPage.vue')),
    },
  ],
})

export default router
