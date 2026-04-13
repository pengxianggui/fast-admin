<script setup lang="ts">
import type { RoleWithAuths } from "@@/apis/role/type.ts"
import * as RoleApi from "@@/apis/role/index.ts"

const props = defineProps<Props>()

const { t } = useI18n()

interface Props {
  id: number
}

const roleWithAuths = ref<RoleWithAuths>({} as RoleWithAuths)
/**
 * 获取角色及角色拥有的权限
 */
function getRoleWithAuths() {
  RoleApi.getRoleWithAuths(props.id).then((res) => {
    roleWithAuths.value = res.data
  })
}

/**
 * 获取模块树及模块下的权限
 */
function getModuleTreeWithAuths() {
  // TODO
}

onMounted(() => {
  getModuleTreeWithAuths()
  getRoleWithAuths()
})
</script>

<template>
  <div>{{ t('menu.bindRole') }}</div>
</template>

<style scoped lang="scss">

</style>
