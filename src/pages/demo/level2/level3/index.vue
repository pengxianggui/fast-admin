<script lang="ts" setup>
defineOptions({
  name: "Level3"
})

const { t } = useI18n()

const text = ref("")
</script>

<template>
  <div class="app-container">
    <el-card :header="t('demo.level3Route')">
      <el-input v-model="text" :placeholder="t('demo.cacheTestPlaceholder')" />
    </el-card>
  </div>
</template>
