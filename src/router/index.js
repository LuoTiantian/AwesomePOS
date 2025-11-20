import Vue from 'vue'
import Router from 'vue-router'
import pos from '@/components/pos'
import AnimationDemo from '@/components/AnimationDemo'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      name: 'pos',
      component: pos
    },
    {
      path: '/animation',
      name: 'animation',
      component: AnimationDemo
    }
  ]
})
