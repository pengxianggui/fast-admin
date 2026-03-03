<script setup lang="ts">
import { FastTableOption } from "fast-crud-ui3"

const tableOption = reactive(new FastTableOption({
  context: this,
  baseUrl: `/user`,
  createTimeField: "createTime",
  style: {
    flexHeight: true
  }
}))

// TODO 用户绑定角色
</script>

<template>
  <fast-table class="app-container" :option="tableOption">
    <fast-table-column prop="id" label="ID" width="120" />
    <fast-table-column-input prop="username" label="用户名" :filter="0" required editable="insert" />
    <fast-table-column-input prop="phone" label="手机号" />
    <fast-table-column-input prop="realName" label="姓名" />
    <fast-table-column-input prop="nickName" label="昵称" />
    <fast-table-column prop="createName" label="创建人" :editable="false" />
    <fast-table-column prop="createTime" label="创建时间" width="180" />
    <fast-table-column prop="updateName" label="最后更新人" />
    <fast-table-column prop="updateTime" label="最后更新时间" width="180" />
  </fast-table>
</template>

<style scoped lang="scss">
</style>
