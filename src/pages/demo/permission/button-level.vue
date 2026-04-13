<script lang="ts" setup>
import { checkRole } from "@@/utils/permission"
import SwitchRoles from "./components/SwitchRoles.vue"
</script>

<template>
  <div class="app-container">
    <SwitchRoles />
    <el-card :header="$t('permission.vRoleExample')" shadow="never" class="margin-top-20">
      <el-button v-role="['admin']">
        admin
      </el-button>
      <el-button v-role="['admin', 'editor']">
        admin 和 editor
      </el-button>
    </el-card>
    <el-card :header="$t('permission.checkPermissionExample')" shadow="never" class="margin-top-20">
      <el-text type="warning" size="large">
        {{ $t('permission.dynamicRenderTip') }}
      </el-text>
      <el-tabs type="border-card" class="margin-top-20">
        <el-tab-pane v-if="checkRole(['admin'])" label="admin">
          <el-tag size="large">
            v-if="checkPermission(['admin'])"
          </el-tag>
        </el-tab-pane>
        <el-tab-pane v-if="checkRole(['admin', 'editor'])" label="admin 和 editor">
          <el-tag size="large">
            v-if="checkPermission(['admin', 'editor'])"
          </el-tag>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<style lang="scss" scoped>
.margin-top-20 {
  margin-top: 20px;
}
</style>
