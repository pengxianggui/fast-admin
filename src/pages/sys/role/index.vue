<script setup lang="ts">
import { FastTableOption } from "fast-crud-ui3"

const tableOption = reactive(new FastTableOption({
  context: this,
  baseUrl: `/role`,
  createTimeField: "createTime",
  style: {
    flexHeight: true
  }
}))

// TODO 角色绑定权限
</script>

<template>
  <fast-table class="app-container" :option="tableOption">
    <!--    <fast-table-column prop="id" label="ID" width="120" /> -->
    <fast-table-column-input prop="code" label="角色编码" width="180" required editable="insert" />
    <fast-table-column-input prop="name" label="角色名" width="180" :filter="0" required />
    <fast-table-column-textarea prop="description" label="描述" width="320" :show-length="20" />
    <fast-table-column prop="createName" label="创建人" />
    <fast-table-column prop="createTime" label="创建时间" width="180" />
    <fast-table-column prop="updateName" label="最后更新人" />
    <fast-table-column prop="updateTime" label="最后更新时间" width="180" />
  </fast-table>
</template>

<style scoped lang="scss">
</style>
