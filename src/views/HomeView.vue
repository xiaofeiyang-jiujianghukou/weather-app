<script setup>
import { ref } from 'vue'
import { useWeather } from '../composables/useWeather'
import { useHistoryStore } from '../stores/history'
import { useRouter } from 'vue-router'

const cityInput = ref('')
const { weatherData, loading, error, fetchWeather } = useWeather()
const historyStore = useHistoryStore()
const router = useRouter()

const handleSearch = async () => {
  if (!cityInput.value.trim()) return
  
  const result = await fetchWeather(cityInput.value.trim())
  
  if (result) {
    // 搜索成功，添加到历史
    historyStore.addCity(result)
  }
}
</script>

<template>
  <div class="home-container">
    <h1>🌤️ 智能天气查询</h1>

    <!-- 搜索框 -->
    <div class="search-box">
      <input 
        v-model="cityInput" 
        @keyup.enter="handleSearch"
        placeholder="输入城市名 (如: Beijing, Shanghai, London)" 
      />
      <button @click="handleSearch" :disabled="loading">
        {{ loading ? '查询中...' : '搜索' }}
      </button>
    </div>

    <!-- 错误提示 -->
    <div v-if="error" class="error-msg">
      ❌ {{ error }}
    </div>

    <!-- 天气展示卡片 -->
    <div v-if="weatherData" class="weather-card">
      <h2>{{ weatherData.city }}, {{ weatherData.country }}</h2>
      <div class="temp">{{ weatherData.temp }}°C</div>
      <div class="details">
        <span>🍃 风速: {{ weatherData.wind }} km/h</span>
        <span>🕒 更新时间: {{ new Date(weatherData.time).toLocaleString() }}</span>
      </div>
      <p class="hint">天气代码: {{ weatherData.code }}</p>
    </div>

    <!-- 空状态 -->
    <div v-if="!loading && !weatherData && !error" class="empty-state">
      👆 输入城市开始查询
    </div>
    
    <div class="nav-link">
      <router-link to="/history">查看搜索历史 →</router-link>
    </div>
  </div>
</template>

<style scoped>
.home-container { max-width: 600px; margin: 40px auto; text-align: center; }
.search-box { display: flex; gap: 10px; margin-bottom: 20px; }
input { flex: 1; padding: 10px; border-radius: 6px; border: 1px solid #ddd; font-size: 16px; }
button { padding: 10px 20px; background: #42b983; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 16px; }
button:disabled { background: #ccc; }
.weather-card { background: #f9f9f9; padding: 20px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.temp { font-size: 48px; font-weight: bold; color: #42b983; margin: 10px 0; }
.details { display: flex; justify-content: space-around; color: #666; }
.error-msg { color: #ff4d4f; margin-bottom: 20px; }
.nav-link { margin-top: 30px; }
a { color: #42b983; text-decoration: none; }
</style>