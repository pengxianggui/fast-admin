import type { RouteRecordRaw } from "vue-router"

// 系统管理
const Layouts = () => import("@/layouts/index.vue")

const sysManageRoutes: RouteRecordRaw[] = [
  {
    path: "/sys",
    component: Layouts,
    redirect: "/sys/user",
    name: "Sys",
    meta: {
      title: "系统管理",
      elIcon: "Setting"
    },
    children: [
      {
        path: "user",
        component: () => import("@/pages/sys/user/index.vue"),
        name: "SysUser",
        meta: {
          title: "用户管理"
        }
      },
      {
        path: "role",
        component: () => import("@/pages/sys/role/index.vue"),
        name: "SysRole",
        meta: {
          title: "角色管理"
        }
      },
      {
        path: "auth",
        component: () => import("@/pages/sys/auth/index.vue"),
        name: "SysAuth",
        meta: {
          title: "权限管理"
        }
      }
    ]
  }
]

export default sysManageRoutes
