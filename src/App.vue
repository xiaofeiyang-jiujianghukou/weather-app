<script setup>
// 不需要引入 useRouter/useRoute 来手动判断激活状态
// 我们利用 <router-link> 的内置特性来实现高亮，这样更安全、性能更好
</script>

<template>
  <div id="app-layout">
    <!-- 1. 全局头部导航 -->
    <header class="global-header">
      <div class="logo" @click="$router.push('/')">
        🌤️ WeatherApp
      </div>
      
      <nav class="main-nav">
        <!-- 
          router-link 会自动添加 'router-link-active' 类名当路径匹配时 
          无需手动编写 isActive 函数，避免 undefined 错误
        -->
        <router-link to="/">
          首页
        </router-link>
        
        <router-link to="/history">
          历史记录
        </router-link>
      </nav>
    </header>

    <!-- 2. 主内容区域 (路由出口) -->
    <main class="main-content">
      <!-- 
        v-slot="{ Component }" 获取当前路由匹配的组件
        v-if="Component" 防止在路由未就绪时解构 undefined 报错
      -->
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" v-if="Component" />
          <!-- 可选：路由切换时的加载占位符 -->
          <div v-else class="route-loading">加载中...</div>
        </transition>
      </router-view>
    </main>

    <!-- 3. 全局页脚 -->
    <footer class="global-footer">
      <p>© 2026 Vue 3 Practice Project. Powered by Open-Meteo.</p>
    </footer>
  </div>
</template>

<style>
/* ===========================
   全局重置与基础样式
   =========================== */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  background-color: #f0f2f5;
  color: #333;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

/* ===========================
   布局结构 (Flexbox)
   =========================== */
#app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* 确保占满整个视口高度 */
}

/* ===========================
   头部导航栏
   =========================== */
.global-header {
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  padding: 0 20px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo {
  font-size: 1.25rem;
  font-weight: 800;
  color: #42b983;
  cursor: pointer;
  user-select: none;
  transition: opacity 0.2s;
}

.logo:hover {
  opacity: 0.8;
}

.main-nav {
  display: flex;
  gap: 15px;
}

/* 导航链接基础样式 */
.main-nav a {
  text-decoration: none;
  color: #666;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.main-nav a:hover {
  background-color: #f0f9f4;
  color: #42b983;
}

/* 🔥 关键：Vue Router 自动添加的激活状态类 */
.main-nav a.router-link-active {
  background-color: #42b983;
  color: white;
  box-shadow: 0 2px 5px rgba(66, 185, 131, 0.3);
}

/* ===========================
   主内容区域
   =========================== */
.main-content {
  flex: 1; /* 撑开剩余空间，将 footer 推到底部 */
  padding: 20px;
  width: 100%;
  max-width: 800px;
  margin: 0 auto; /* 居中显示 */
}

.route-loading {
  text-align: center;
  color: #999;
  padding: 40px;
  font-style: italic;
}

/* ===========================
   页脚
   =========================== */
.global-footer {
  text-align: center;
  padding: 20px;
  color: #999;
  font-size: 0.85rem;
  border-top: 1px solid #eaeaea;
  background-color: #fff;
  margin-top: auto;
}

/* ===========================
   页面切换动画 (Fade)
   =========================== */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>