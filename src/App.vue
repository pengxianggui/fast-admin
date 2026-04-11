<script lang="ts" setup>
import { useGreyAndColorWeakness } from "@@/composables/useGreyAndColorWeakness"
import { useTheme } from "@@/composables/useTheme"
import { getLang } from "@@/utils/local-storage"
import en from "element-plus/es/locale/lang/en"
import zhCn from "element-plus/es/locale/lang/zh-cn"

const { initTheme } = useTheme()
const { initGreyAndColorWeakness } = useGreyAndColorWeakness()
// 初始化主题
initTheme()
// 初始化灰色模式和色弱模式
initGreyAndColorWeakness()
// #endregion

// 根据当前语言设置 Element Plus 语言包
const currentLang = ref<"en" | "zh">(getLang() as "en" | "zh")
const locale = computed(() => currentLang.value === "en" ? en : zhCn)

// 监听语言切换事件
function handleLangChange(event: Event) {
  const customEvent = event as CustomEvent<{ lang: "en" | "zh" }>
  currentLang.value = customEvent.detail.lang
}

// 在组件挂载时添加事件监听
onMounted(() => {
  window.addEventListener("lang-change", handleLangChange)
})

// 在组件卸载时移除事件监听
onUnmounted(() => {
  window.removeEventListener("lang-change", handleLangChange)
})
</script>

<template>
  <el-config-provider :locale="locale">
    <router-view />
  </el-config-provider>
</template>
