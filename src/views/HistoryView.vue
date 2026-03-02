<script setup>
import { useHistoryStore } from '../stores/history'
import { useRouter } from 'vue-router'

const historyStore = useHistoryStore()
const router = useRouter()

const goToCity = (cityName) => {
  // 编程式导航回首页，并可以通过 query 传递参数（可选）
  // 这里简单跳转，用户在首页再次输入或我们可以优化 useWeather 支持直接加载
  router.push('/')
  // 实际项目中可以触发一个全局事件或直接调用 store 动作来预加载
  alert(`即将查询：${cityName} (请在首页输入)`); 
}

const clearAll = () => {
  if(confirm('确定清空历史吗？')) {
    historyStore.clearHistory()
  }
}
</script>

<template>
  <div class="history-container">
    <h1>📜 搜索历史</h1>
    
    <div v-if="historyStore.cities.length === 0" class="empty">
      暂无历史记录
    </div>

    <ul v-else class="history-list">
      <li v-for="(city, index) in historyStore.cities" :key="index" @click="goToCity(city.name)">
        <span class="name">{{ city.name }}</span>
        <span class="country">{{ city.country }}</span>
      </li>
    </ul>

    <button v-if="historyStore.cities.length > 0" @click="clearAll" class="clear-btn">
      清空历史
    </button>

    <div class="nav-link">
      <router-link to="/">← 返回首页</router-link>
    </div>
  </div>
</template>

<style scoped>
.history-container { max-width: 600px; margin: 40px auto; }
.history-list { list-style: none; padding: 0; }
.history-list li {
  background: white; border: 1px solid #eee;
  padding: 15px; margin-bottom: 10px;
  border-radius: 8px; cursor: pointer;
  display: flex; justify-content: space-between;
  transition: transform 0.2s;
}
.history-list li:hover { transform: translateX(5px); border-color: #42b983; }
.clear-btn { background: #ff4d4f; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; width: 100%; margin-top: 20px;}
.nav-link { margin-top: 20px; text-align: center; }
</style>