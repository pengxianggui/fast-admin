<script lang="ts" setup>
import { useFullscreenLoading } from "@@/composables/useFullscreenLoading"
import { getErrorApi, getSuccessApi } from "./apis/use-fullscreen-loading"

const { t } = useI18n()

const svg = `
  <path class="path" d="
    M 30 15
    L 28 17
    M 25.61 25.61
    A 15 15, 0, 0, 1, 15 30
    A 15 15, 0, 1, 1, 27.99 7.5
    L 15 15
  " style="stroke-width: 4px; fill: rgba(0, 0, 0, 0)"/>
`

const options = {
  text: t("demo.errorLoading"),
  background: "#F56C6C20",
  svg,
  svgViewBox: "-10, -10, 50, 50"
}

async function querySuccess() {
  const res = await useFullscreenLoading(getSuccessApi)([1, 2, 3])
  ElMessage.success(t("demo.successMessage", { message: res.message, params: res.data.list.toString() }))
}

async function queryError() {
  try {
    await useFullscreenLoading(getErrorApi, options)()
  } catch (error) {
    ElMessage.error((error as Error).message)
  }
}
</script>

<template>
  <div class="app-container">
    <el-alert
      :title="t('common.exampleDesc')"
      type="primary"
      :description="t('demo.fullscreenLoadingDesc')"
      show-icon
    />
    <el-card :header="t('common.example')" shadow="never">
      <el-button type="primary" @click="querySuccess">
        {{ t('demo.querySuccess') }}
      </el-button>
      <el-button type="danger" @click="queryError">
        {{ t('demo.queryFail') }}
      </el-button>
    </el-card>
  </div>
</template>

<style lang="scss" scoped>
.el-alert {
  margin-bottom: 20px;
}

.el-card {
  margin-bottom: 20px;
}
</style>
