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

    // 生产环境不生成 source map（提升安全性）
    sourcemap: false,

    // 使用 esbuild 压缩（Vite 默认，速度快）
    minify: 'esbuild',

    // 资源文件命名 - 添加内容哈希以支持长期缓存
    rollupOptions: {
      output: {
        // 入口文件命名
        entryFileNames: 'assets/js/[name]-[hash].js',

        // 代码分割的 chunk 命名
        chunkFileNames: 'assets/js/[name]-[hash].js',

        // 静态资源命名
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.')
          const ext = info[info.length - 1]

          // 根据文件类型分类存放
          if (/\.(png|jpe?g|gif|svg|webp|ico)$/i.test(assetInfo.name)) {
            return 'assets/images/[name]-[hash][extname]'
          }
          if (/\.(woff2?|eot|ttf|otf)$/i.test(assetInfo.name)) {
            return 'assets/fonts/[name]-[hash][extname]'
          }
          if (/\.css$/i.test(assetInfo.name)) {
            return 'assets/css/[name]-[hash][extname]'
          }
          return 'assets/[name]-[hash][extname]'
        },

        // 代码分割配置
        manualChunks: {
          // 将 Vue 相关库单独打包
          'vue-vendor': ['vue']
        }
      }
    },

    // 压缩选项
    terserOptions: {
      compress: {
        // 生产环境移除 console.log
        drop_console: true,
        drop_debugger: true
      }
    },

    // chunk 大小警告阈值 (kB)
    chunkSizeWarningLimit: 500,

    // 内联资源大小阈值 (bytes) - 小于此值的资源会被内联为 base64
    assetsInlineLimit: 4096
  },

  // 开发服务器配置
  server: {
    // 启用热更新
    hmr: true,

    // 启动时自动打开浏览器
    open: false
  },

  // 优化依赖预构建
  optimizeDeps: {
    include: ['vue', 'axios']
  }
})
