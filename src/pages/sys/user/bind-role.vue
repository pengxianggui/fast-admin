<script setup lang="ts">
import type { RoleItem } from "@@/apis/users/type"
import * as UserApi from "@@/apis/users/index.ts"

const props = defineProps<Props>()

const emit = defineEmits<{
  ok: []
}>()

const { t } = useI18n()

interface Props {
  user: { id: number, username: string }
}

const loading = ref(false)
const allRoles = ref<RoleItem[]>([])
const selectedRoleIds = ref<number[]>([])

function loadAllRoles() {
  UserApi.getAllRolesApi().then((res) => {
    allRoles.value = res.data
  })
}

function loadUserRoles() {
  loading.value = true
  UserApi.getRolesOfUserApi(props.user.id).then((res) => {
    selectedRoleIds.value = res.data.map(role => role.id)
  }).finally(() => {
    loading.value = false
  })
}

function handleBindRoles() {
  loading.value = true
  UserApi.bindRolesToUserApi(props.user.id, selectedRoleIds.value).then(() => {
    ElMessage.success(t("common.updateSuccess"))
    emit("ok")
  }).finally(() => {
    loading.value = false
  })
}

onMounted(() => {
  loadAllRoles()
  loadUserRoles()
})
</script>

<template>
  <div class="bind-role-container">
    <el-checkbox-group v-model="selectedRoleIds" v-loading="loading">
      <el-checkbox v-for="role in allRoles" :key="role.id" :value="role.id" :label="role.id">
        {{ role.name }}（{{ role.code }}）
      </el-checkbox>
    </el-checkbox-group>
    <div class="footer">
      <el-button type="primary" :loading="loading" @click="handleBindRoles">
        {{ t('common.submit') }}
      </el-button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.bind-role-container {
  padding: 10px 0;

  .user-info {
    margin-bottom: 16px;
  }

  .footer {
    margin-top: 16px;
    text-align: right;
  }
}
</style>
