// src/main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router' // 确保 src/router/index.ts (或 .js) 存在

// 创建 Vue 实例
const app = createApp(App)

// 创建 Pinia 实例
const pinia = createPinia()

// 挂载插件
app.use(pinia)
app.use(router)

// 挂载到 DOM
app.mount('#app')