<script lang="ts" setup>
// 非管理员首页
import SvgDashboard from "../images/dashboard.svg?component" // vite-svg-loader 插件的功能
</script>

<template>
  <!-- TODO 定制化(非管理员)首页 -->
  <div class="app-container center">
    <SvgDashboard class="svg" />
    <p>欢迎来到首页</p>
  </div>
</template>

<style lang="scss" scoped>
.center {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .svg {
    width: 600px;
    max-width: 100%;
  }
}
</style>
