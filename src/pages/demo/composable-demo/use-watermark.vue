<script lang="ts" setup>
import { useWatermark } from "@@/composables/useWatermark"

const { t } = useI18n()

const localRef = useTemplateRef("localRef")

const { setWatermark, clearWatermark } = useWatermark(localRef)

const { setWatermark: setGlobalWatermark, clearWatermark: clearGlobalWatermark } = useWatermark()
</script>

<template>
  <div class="app-container">
    <el-alert
      :title="t('common.exampleDesc')"
      type="primary"
      :description="t('demo.watermarkDesc')"
      show-icon
    />
    <el-card :header="t('common.example')" shadow="never">
      <div ref="localRef" class="local" />
      <template #footer>
        <el-button-group>
          <el-button type="primary" @click="setWatermark(t('demo.localWatermark'), { color: '#409eff' })">
            {{ t('demo.createLocalWatermark') }}
          </el-button>
          <el-button type="warning" @click="setWatermark(t('demo.localWatermarkNoDefense'), { color: '#e6a23c', defense: false })">
            {{ t('demo.createLocalWatermarkNoDefense') }}
          </el-button>
          <el-button type="danger" @click="clearWatermark">
            {{ t('demo.clearLocalWatermark') }}
          </el-button>
        </el-button-group>
        <el-button-group>
          <el-button type="primary" @click="setGlobalWatermark(t('demo.globalWatermark'), { color: '#409eff' })">
            {{ t('demo.createGlobalWatermark') }}
          </el-button>
          <el-button type="warning" @click="setGlobalWatermark(t('demo.globalWatermarkNoDefense'), { color: '#e6a23c', defense: false })">
            {{ t('demo.createGlobalWatermarkNoDefense') }}
          </el-button>
          <el-button type="danger" @click="clearGlobalWatermark">
            {{ t('demo.clearGlobalWatermark') }}
          </el-button>
        </el-button-group>
      </template>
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

.local {
  height: 35vh;
  border: 2px dashed var(--el-color-primary);
}

.el-button-group {
  margin-right: 12px;
  margin-bottom: 5px;
}
</style>
