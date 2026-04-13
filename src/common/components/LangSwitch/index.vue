<script setup lang="ts">
import { LocaleEnum } from "@@/constants/app-key"
import { getLang, setLang } from "@@/utils/local-storage"

const lang = ref<LocaleEnum>(getLang() as LocaleEnum)

function toggleLang() {
  const newLang = lang.value === LocaleEnum.ZhCN ? LocaleEnum.En : LocaleEnum.ZhCN
  lang.value = newLang
  setLang(newLang)
  window.dispatchEvent(new CustomEvent("lang-change", { detail: { lang: newLang } }))
}
</script>

<template>
  <div class="lang-switch" @click="toggleLang" :title="lang === LocaleEnum.ZhCN ? 'Switch to English' : '切换为中文'">
    {{ lang === LocaleEnum.ZhCN ? "中" : "En" }}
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
