<script setup lang="ts">
import { FastTableOption } from "fast-crud-ui3"

const { t } = useI18n()

const tableOption = reactive(new FastTableOption({
  context: this,
  baseUrl: `/user`,
  createTimeField: "createTime",
  style: {
    flexHeight: true
  }
}))
</script>

<template>
  <fast-table class="app-container" :option="tableOption">
    <fast-table-column prop="id" :label="t('table.id')" width="120" />
    <fast-table-column-input prop="username" :label="t('table.username')" :filter="0" required editable="insert" />
    <fast-table-column-input prop="phone" :label="t('table.phone')" />
    <fast-table-column-input prop="realName" :label="t('table.realName')" />
    <fast-table-column-input prop="nickName" :label="t('table.nickName')" />
    <fast-table-column prop="createName" :label="t('table.createName')" :editable="false" />
    <fast-table-column-date-picker prop="createTime" :label="t('table.createTime')" width="180" />
    <fast-table-column prop="updateName" :label="t('table.updateName')" />
    <fast-table-column-date-picker prop="updateTime" :label="t('table.updateTime')" width="180" />
  </fast-table>
</template>

<style scoped lang="scss">
</style>
