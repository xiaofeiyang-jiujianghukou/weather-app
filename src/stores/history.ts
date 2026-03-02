import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useHistoryStore = defineStore('history', () => {
  // 初始化：从 localStorage 读取
  const saved = localStorage.getItem('weather_history')
  const cities = ref(saved ? JSON.parse(saved) : [])

  // 监听变化，自动同步到 localStorage
  watch(cities, (newVal) => {
    localStorage.setItem('weather_history', JSON.stringify(newVal))
  }, { deep: true })

  // 添加城市到历史 (去重，并保持最新在前)
  function addCity(cityData) {
    const index = cities.value.findIndex(c => c.id === cityData.id)
    if (index !== -1) {
      // 如果已存在，移到最前面
      cities.value.splice(index, 1)
    }
    cities.value.unshift(cityData)
    
    // 只保留最近 5 个
    if (cities.value.length > 5) {
      cities.value.pop()
    }
  }

  function clearHistory() {
    cities.value = []
  }

  return { cities, addCity, clearHistory }
})