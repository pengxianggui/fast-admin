<script lang="ts" setup>
import { useGreyAndColorWeakness } from "@@/composables/useGreyAndColorWeakness"
import { useTheme } from "@@/composables/useTheme"
import { LocaleEnum } from "@@/constants/app-key"
import { getLang } from "@@/utils/local-storage"
import en from "element-plus/es/locale/lang/en"
import zhCn from "element-plus/es/locale/lang/zh-cn"
import { setLanguage } from "fast-crud-ui3"
import i18n from "@/i18n"

const { locale } = useI18n()

const { initTheme } = useTheme()
const { initGreyAndColorWeakness } = useGreyAndColorWeakness()
// 初始化主题
initTheme()
// 初始化灰色模式和色弱模式
initGreyAndColorWeakness()
// #endregion

const currentLang = ref<LocaleEnum>(getLang() as LocaleEnum)
const localeLang = computed(() => currentLang.value === LocaleEnum.En ? en : zhCn)

// 监听语言切换事件
function handleLangChange(event: Event) {
  const customEvent = event as CustomEvent<{ lang: LocaleEnum }>
  currentLang.value = customEvent.detail.lang
  i18n.global.locale.value = customEvent.detail.lang
  setLanguage(customEvent.detail.lang)
  locale.value = customEvent.detail.lang
  // location.reload() // 防止fastcrud内部部分文案未更新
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
  <el-config-provider :locale="localeLang">
    <router-view />
  </el-config-provider>
</template>
