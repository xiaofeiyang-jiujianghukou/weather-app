import { ref } from 'vue'
import axios from 'axios'

export function useWeather() {
  const weatherData = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Open-Meteo 需要先通过地理编码 API 获取经纬度
  // 这里为了简化，我们假设用户输入的是标准城市名，实际项目中通常需要专门的 Geocoding API
  // 演示用：硬编码几个城市的坐标映射，或使用 open-meteo 的 geocoding 接口
  
  const fetchWeather = async (cityName) => {
    loading.value = true
    error.value = null
    weatherData.value = null

    try {
      // 1. 先获取城市经纬度 (使用 Open-Meteo Geocoding API)
      const geoRes = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
        params: { name: cityName, count: 1, language: 'zh', format: 'json' }
      })

      if (!geoRes.data.results || geoRes.data.results.length === 0) {
        throw new Error('未找到该城市，请检查拼写')
      }

      const { latitude, longitude, name, country } = geoRes.data.results[0]

      // 2. 根据经纬度获取天气
      const weatherRes = await axios.get('https://api.open-meteo.com/v1/forecast', {
        params: {
          latitude,
          longitude,
          current_weather: true,
          timezone: 'auto'
        }
      })

      const current = weatherRes.data.current_weather
      
      // 组装数据
      weatherData.value = {
        city: name,
        country: country,
        temp: current.temperature,
        wind: current.windspeed,
        code: current.weathercode,
        time: current.time
      }

      return { id: `${latitude}-${longitude}`, name, country } // 返回用于存储历史的信息

    } catch (err) {
      error.value = err.message || '请求失败'
      return null
    } finally {
      loading.value = false
    }
  }

  return {
    weatherData,
    loading,
    error,
    fetchWeather
  }
}