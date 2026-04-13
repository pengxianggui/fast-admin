/* eslint-disable perfectionist/sort-imports */

// core
import { pinia } from "@/pinia"
import { router } from "@/router"
import { installPlugins } from "@/plugins"
import App from "@/App.vue"
import i18n from "@/i18n"
// css
import "normalize.css"
import "nprogress/nprogress.css"
import "element-plus/theme-chalk/dark/css-vars.css"
import "fast-crud-ui3/lib/style.css"
import "@@/assets/styles/index.scss"

// 创建应用实例
const app = createApp(App)

// 安装插件（全局组件、自定义指令等）
installPlugins(app)

// 安装 pinia, router 和 i18n
app.use(pinia).use(router).use(i18n)

// router 准备就绪后挂载应用
router.isReady().then(() => {
  app.mount("#app")
})
