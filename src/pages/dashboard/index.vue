<script lang="ts" setup>
import { useUserStore } from "@/pinia/stores/user"
import Admin from "./components/Admin.vue"
import General from "./components/General.vue"

const userStore = useUserStore()

const isAdmin = userStore.roles.includes("admin")
const Dashboard = isAdmin ? Admin : General // 可定制化针对不同角色显示不同首页
</script>

<template>
  <component :is="Dashboard" />
</template>
