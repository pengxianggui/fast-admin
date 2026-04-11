<script setup lang="ts">
import { getLang, setLang } from "@@/utils/local-storage"

const lang = ref<"en" | "zh">(getLang() as "en" | "zh")

function toggleLang() {
  const newLang = lang.value === "zh" ? "en" : "zh"
  lang.value = newLang
  setLang(newLang)
  // 触发一个自定义事件，通知其他组件语言已更改
  window.dispatchEvent(new CustomEvent("lang-change", { detail: { lang: newLang } }))
}
</script>

<template>
  <div class="lang-switch" @click="toggleLang" :title="lang === 'zh' ? 'change to En' : '切换为中文'">
    {{ lang === "zh" ? "中" : "En" }}
  </div>
</template>

<style scoped lang="scss">
.lang-switch {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  cursor: pointer;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  color: var(--el-text-color-regular);
  transition:
    background-color 0.3s,
    color 0.3s;

  &:hover {
    background-color: var(--el-bg-color-page);
    color: var(--el-color-primary);
  }
}
</style>
