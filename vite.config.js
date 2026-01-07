import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // GitHub Pages 部署配置
  // 如果使用自定义域名（一级域名），base 应该设置为 '/'
  // 如果使用 username.github.io/repo-name，base 应该设置为 '/repo-name/'
  base: '/',
  build: {
    // 输出目录
    outDir: 'dist',
    // 生成资源文件的目录
    assetsDir: 'assets',
    // 启用 CSS 代码分割
    cssCodeSplit: true,
    // 构建后生成 source map
    sourcemap: false,
    // 使用 esbuild 压缩（Vite 默认）
    minify: 'esbuild'
  }
})
