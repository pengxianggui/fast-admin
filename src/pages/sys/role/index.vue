<script setup lang="ts">
import type { Role } from "@@/apis/role/type.ts"
import { FastTableOption } from "fast-crud-ui3"

const { t } = useI18n()

const router = useRouter()
const tableOption = reactive(new FastTableOption({
  context: this,
  baseUrl: `/role`,
  createTimeField: "createTime",
  style: {
    flexHeight: true
  }
}))

// eslint-disable-next-line unused-imports/no-unused-vars
function toBindAuth(role: Role) {
  router.push({ path: `/sys/role/bindAuth/${role.id}` })
}
</script>

<template>
  <fast-table class="app-container" :option="tableOption">
    <fast-table-column-input prop="code" :label="t('table.role.code')" width="180" required editable="insert" />
    <fast-table-column-input prop="name" :label="t('table.role.name')" width="180" :filter="0" required />
    <fast-table-column-textarea prop="description" :label="t('table.role.description')" width="320" :show-length="20" />
    <fast-table-column prop="createName" :label="t('table.createName')" />
    <fast-table-column-date-picker prop="createTime" :label="t('table.createTime')" width="180" :editable="false" />
    <fast-table-column prop="updateName" :label="t('table.updateName')" />
    <fast-table-column-date-picker prop="updateTime" :label="t('table.updateTime')" width="180" :editable="false" />
  </fast-table>
</template>

<style scoped lang="scss">
</style>
