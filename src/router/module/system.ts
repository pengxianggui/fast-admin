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
        path: "user/:id/bind-role",
        component: () => import("@/pages/sys/user/bind-role.vue"),
        name: "UserBindRole",
        meta: {
          title: "绑定角色",
          hidden: true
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
        path: "role/:id/bind-auth",
        component: () => import("@/pages/sys/role/bind-auth.vue"),
        name: "RoleBindAuth",
        meta: {
          title: "绑定权限",
          hidden: true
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
