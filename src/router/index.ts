// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import HistoryView from '../views/HistoryView.vue'

const router = createRouter({
  history: createWebHistory(), // 确保这里没有额外的 base 路径，除非你配置了
  routes: [
    {
      path: '/', 
      name: 'home',
      component: HomeView
    },
    {
      path: '/history',
      name: 'history',
      component: HistoryView
    },
    // 🔥 建议添加一个通配符路由，防止访问未知路径时 <router-view> 为空
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: { template: '<div>404 - 页面未找到</div>' } 
    }
  ]
})

export default router