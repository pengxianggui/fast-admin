<script lang="ts" setup>
import { useFetchSelect } from "@@/composables/useFetchSelect"
import { getSelectDataApi } from "./apis/use-fetch-select"

const { t } = useI18n()

const { loading, options, value } = useFetchSelect({
  api: getSelectDataApi
})
</script>

<template>
  <div class="app-container">
    <el-alert
      :title="t('common.exampleDesc')"
      type="primary"
      :description="t('demo.fetchSelectDesc')"
      show-icon
    />
    <el-card :header="t('demo.selectExample')" shadow="never" v-loading="loading">
      <el-select v-model="value" filterable>
        <el-option v-for="(item, index) in options" v-bind="item" :key="index" :placeholder="t('form.pleaseSelect')" />
      </el-select>
    </el-card>
    <el-card :header="t('demo.selectV2Example')" shadow="never" v-loading="loading">
      <el-select-v2 v-model="value" :options="options" filterable :placeholder="t('form.pleaseSelect')" />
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
