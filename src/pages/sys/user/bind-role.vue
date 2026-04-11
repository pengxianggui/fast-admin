<script setup lang="ts">
import type { RoleWithAuths } from "@@/apis/role/type.ts"
import * as RoleApi from "@@/apis/role/index.ts"

interface Props {
  id: number
}

const props = defineProps<Props>()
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
  <div>绑定角色</div>
</template>

<style scoped lang="scss">

</style>
