<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import Yiyan from './components/Yiyan.vue'

const currentYear = new Date().getFullYear()
const mouseX = ref(0)
const mouseY = ref(0)

// 使用 RAF 节流优化鼠标跟随效果
let rafId = null
let targetX = 0
let targetY = 0

const handleMouseMove = (e) => {
  targetX = e.clientX
  targetY = e.clientY
  
  if (!rafId) {
    rafId = requestAnimationFrame(() => {
      mouseX.value = targetX
      mouseY.value = targetY
      rafId = null
    })
  }
}

// 暗色模式支持
const isDarkMode = ref(false)

const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  document.documentElement.classList.toggle('dark', isDarkMode.value)
  localStorage.setItem('darkMode', isDarkMode.value ? 'dark' : 'light')
}

const initDarkMode = () => {
  // 优先读取用户保存的偏好
  const savedMode = localStorage.getItem('darkMode')
  if (savedMode) {
    isDarkMode.value = savedMode === 'dark'
  } else {
    // 跟随系统偏好
    isDarkMode.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  document.documentElement.classList.toggle('dark', isDarkMode.value)
}

// 监听系统主题变化
const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
const handleSystemThemeChange = (e) => {
  // 仅当用户未手动设置时才跟随系统
  if (!localStorage.getItem('darkMode')) {
    isDarkMode.value = e.matches
    document.documentElement.classList.toggle('dark', isDarkMode.value)
  }
}

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove)
  mediaQuery.addEventListener('change', handleSystemThemeChange)
  initDarkMode()
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
  mediaQuery.removeEventListener('change', handleSystemThemeChange)
  if (rafId) {
    cancelAnimationFrame(rafId)
  }
})

const socialLinks = [
  { name: 'GitHub', icon: 'github', url: 'https://github.com/sreio' },
  { name: 'Docs', icon: 'book', url: 'https://docs.sreio.com' }
]
</script>

<template>
  <div class="app-container" :class="{ 'dark-mode': isDarkMode }">
    <!-- 暗色模式切换按钮 -->
    <button 
      class="theme-toggle" 
      @click="toggleDarkMode" 
      :title="isDarkMode ? '切换到亮色模式' : '切换到暗色模式'"
      aria-label="切换主题模式"
    >
      <!-- 太阳图标 (亮色模式显示) -->
      <svg v-if="isDarkMode" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>
      <!-- 月亮图标 (暗色模式显示) -->
      <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    </button>

    <!-- 动态背景 -->
    <div class="bg-gradient"></div>
    <div class="bg-pattern"></div>
    <div 
      class="cursor-glow" 
      :style="{ left: mouseX + 'px', top: mouseY + 'px' }"
    ></div>
    
    <!-- 浮动装饰元素 -->
    <div class="floating-shapes">
      <div class="shape shape-1"></div>
      <div class="shape shape-2"></div>
      <div class="shape shape-3"></div>
    </div>

    <!-- 主内容区 -->
    <main class="main-content">
      <!-- Logo/头像区域 -->
      <div class="hero-section">
        
        <h1 class="site-title">
          <span class="title-gradient">Sreio</span>
        </h1>
        
        <p class="site-subtitle">开发者 · 创造者 · 追梦人</p>
      </div>

      <!-- 一言组件 -->
      <section class="yiyan-section">
        <Yiyan :show-detail="true" />
      </section>

      <!-- 社交链接 -->
      <nav class="social-links">
        <a 
          v-for="link in socialLinks" 
          :key="link.name"
          :href="link.url"
          :title="link.name"
          target="_blank"
          rel="noopener noreferrer"
          class="social-link"
        >
          <svg v-if="link.icon === 'github'" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          <svg v-if="link.icon === 'book'" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
          </svg>
          <span class="link-label">{{ link.name }}</span>
        </a>
      </nav>
    </main>

    <!-- 页脚 -->
    <footer class="site-footer">
      <p>© {{ currentYear }} Sreio. All rights reserved.</p>
    </footer>
  </div>
</template>

<style scoped>
/* ===== 主题切换按钮 ===== */
.theme-toggle {
  position: fixed;
  top: 1.5rem;
  right: 1.5rem;
  z-index: 100;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(59, 130, 246, 0.15);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #64748b;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
}

.theme-toggle:hover {
  background: rgba(59, 130, 246, 0.1);
  border-color: rgba(59, 130, 246, 0.3);
  color: #3b82f6;
  transform: scale(1.05);
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.15);
}

.theme-toggle:active {
  transform: scale(0.95);
}

.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  transition: background-color 0.4s ease;
}

/* 背景效果 - 白色为主，蓝色点缀 */
.bg-gradient {
  position: fixed;
  inset: 0;
  background: 
    radial-gradient(ellipse at 20% 20%, rgba(59, 130, 246, 0.08) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 80%, rgba(59, 130, 246, 0.06) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 100%, rgba(147, 197, 253, 0.1) 0%, transparent 60%),
    linear-gradient(180deg, #ffffff 0%, #f8fafc 50%, #f1f5f9 100%);
  z-index: -3;
  transition: background 0.4s ease;
}

.bg-pattern {
  position: fixed;
  inset: 0;
  background-image: 
    radial-gradient(rgba(59, 130, 246, 0.04) 1px, transparent 1px);
  background-size: 40px 40px;
  z-index: -2;
  transition: background-image 0.4s ease;
}

.cursor-glow {
  position: fixed;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
  z-index: -1;
  transition: background 0.4s ease;
}

/* 浮动装饰 */
.floating-shapes {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: -1;
}

.shape {
  position: absolute;
  border-radius: 50%;
  opacity: 0.4;
  filter: blur(60px);
  transition: background 0.4s ease;
}

.shape-1 {
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(147, 197, 253, 0.2));
  top: 10%;
  left: 10%;
  animation: float 15s ease-in-out infinite;
}

.shape-2 {
  width: 250px;
  height: 250px;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.12), rgba(96, 165, 250, 0.18));
  bottom: 20%;
  right: 15%;
  animation: float 18s ease-in-out infinite reverse;
}

.shape-3 {
  width: 200px;
  height: 200px;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(59, 130, 246, 0.15));
  top: 60%;
  left: 60%;
  animation: float 20s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(30px, -30px) rotate(5deg); }
  50% { transform: translate(-20px, 20px) rotate(-5deg); }
  75% { transform: translate(-30px, -20px) rotate(3deg); }
}

/* 主内容 */
.main-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;
  padding: 2rem;
  width: 100%;
  max-width: 800px;
}

/* Hero 区域 */
.hero-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.avatar-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ffffff, #f1f5f9);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
  box-shadow: 
    0 10px 40px rgba(59, 130, 246, 0.15),
    0 4px 12px rgba(0, 0, 0, 0.05),
    inset 0 -2px 6px rgba(59, 130, 246, 0.1);
  border: 2px solid rgba(59, 130, 246, 0.1);
  transition: all 0.4s ease;
}

.avatar-text {
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.site-title {
  margin: 0;
  font-size: 3.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.title-gradient {
  background: linear-gradient(135deg, #1e293b 0%, #3b82f6 50%, #2563eb 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 40px rgba(59, 130, 246, 0.2);
  transition: all 0.4s ease;
}

.site-subtitle {
  font-size: 1.2rem;
  color: #64748b;
  font-weight: 400;
  letter-spacing: 0.15em;
  transition: color 0.4s ease;
}

/* 一言区域 */
.yiyan-section {
  width: 100%;
  display: flex;
  justify-content: center;
}

/* 社交链接 */
.social-links {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  justify-content: center;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(59, 130, 246, 0.15);
  border-radius: 50px;
  color: #475569;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.social-link:hover {
  background: rgba(59, 130, 246, 0.1);
  border-color: rgba(59, 130, 246, 0.3);
  color: #3b82f6;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.15);
}

.link-label {
  opacity: 0;
  max-width: 0;
  overflow: hidden;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.social-link:hover .link-label {
  opacity: 1;
  max-width: 100px;
  margin-left: 0.25rem;
}

/* 页脚 */
.site-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1.5rem;
  text-align: center;
  color: #94a3b8;
  font-size: 0.85rem;
  background: linear-gradient(to top, rgba(248, 250, 252, 0.95), transparent);
  transition: all 0.4s ease;
}

/* ===== 暗色模式样式 ===== */
.dark-mode .theme-toggle {
  background: rgba(30, 41, 59, 0.9);
  border-color: rgba(96, 165, 250, 0.3);
  color: #93c5fd;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.dark-mode .theme-toggle:hover {
  background: rgba(59, 130, 246, 0.2);
  border-color: rgba(96, 165, 250, 0.5);
  color: #60a5fa;
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.25);
}

.dark-mode .bg-gradient {
  background: 
    radial-gradient(ellipse at 20% 20%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 100%, rgba(37, 99, 235, 0.12) 0%, transparent 60%),
    linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
}

.dark-mode .bg-pattern {
  background-image: 
    radial-gradient(rgba(96, 165, 250, 0.06) 1px, transparent 1px);
}

.dark-mode .cursor-glow {
  background: radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, transparent 70%);
}

.dark-mode .shape-1 {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.25), rgba(37, 99, 235, 0.3));
}

.dark-mode .shape-2 {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(96, 165, 250, 0.25));
}

.dark-mode .shape-3 {
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.18), rgba(59, 130, 246, 0.22));
}

.dark-mode .title-gradient {
  background: linear-gradient(135deg, #e2e8f0 0%, #60a5fa 50%, #3b82f6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 60px rgba(59, 130, 246, 0.4);
}

.dark-mode .site-subtitle {
  color: #94a3b8;
}

.dark-mode .social-link {
  background: rgba(30, 41, 59, 0.8);
  border-color: rgba(96, 165, 250, 0.2);
  color: #cbd5e1;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.dark-mode .social-link:hover {
  background: rgba(59, 130, 246, 0.2);
  border-color: rgba(96, 165, 250, 0.4);
  color: #60a5fa;
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.2);
}

.dark-mode .site-footer {
  color: #64748b;
  background: linear-gradient(to top, rgba(15, 23, 42, 0.95), transparent);
}

/* 响应式 */
@media (max-width: 768px) {
  .theme-toggle {
    top: 1rem;
    right: 1rem;
    width: 40px;
    height: 40px;
  }

  .site-title {
    font-size: 2.5rem;
  }
  
  .site-subtitle {
    font-size: 1rem;
  }
  
  .main-content {
    gap: 2rem;
    padding: 1rem;
  }
  
  .shape-1, .shape-2, .shape-3 {
    transform: scale(0.6);
  }
}
</style>
