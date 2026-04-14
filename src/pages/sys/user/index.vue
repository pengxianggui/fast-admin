<script setup lang="ts">
import { FastTableOption, util } from "fast-crud-ui3"
import RoleBind from "./bind-role.vue"

const { t } = useI18n()

const tableOption = reactive(new FastTableOption({
  context: this,
  baseUrl: `/user`,
  createTimeField: "createTime",
  style: {
    flexHeight: true
  }
}))

function bindRoles(row: { row: { id: number, username: string } }) {
  util.openDialog({
    component: RoleBind,
    props: {
      user: row.row
    },
    dialogProps: {
      title: t("table.user.bindRolesTitle", { username: row.row.username }),
      width: "50%"
    }
  })
}
</script>

<template>
  <fast-table class="app-container" :option="tableOption">
    <fast-table-column prop="id" :label="t('table.id')" width="120" />
    <fast-table-column-input prop="username" :label="t('table.user.username')" :filter="0" required editable="insert" />
    <fast-table-column-input prop="phone" :label="t('table.user.phone')" />
    <fast-table-column-input prop="realName" :label="t('table.user.realName')" />
    <fast-table-column-input prop="nickName" :label="t('table.user.nickName')" />
    <fast-table-column prop="createName" :label="t('table.createName')" :editable="false" />
    <fast-table-column-date-picker prop="createTime" :label="t('table.createTime')" width="180" :editable="false" />
    <fast-table-column prop="updateName" :label="t('table.updateName')" />
    <fast-table-column-date-picker prop="updateTime" :label="t('table.updateTime')" width="180" :editable="false" />
    <el-table-column label="操作" width="180px" fixed="right">
      <template #default="scope">
        <el-button link @click="bindRoles(scope.row)">
          {{ t('table.user.bindRoles') }}
        </el-button>
      </template>
    </el-table-column>
  </fast-table>
</template>

<style scoped lang="scss">
</style>
