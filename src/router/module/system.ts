import type { RouteRecordRaw } from "vue-router"

const Layouts = () => import("@/layouts/index.vue")

const sysManageRoutes: RouteRecordRaw[] = [
  {
    path: "/sys",
    component: Layouts,
    redirect: "/sys/user",
    name: "Sys",
    meta: {
      title: "menu.systemManager",
      elIcon: "Setting",
      roles: ["admin"]
    },
    children: [
      {
        path: "user",
        component: () => import("@/pages/sys/user/index.vue"),
        name: "SysUser",
        meta: {
          title: "menu.userManager",
          roles: ["admin"]
        }
      },
      {
        path: "role",
        component: () => import("@/pages/sys/role/index.vue"),
        name: "SysRole",
        meta: {
          title: "menu.roleManager",
          roles: ["admin"]
        }
      },
      {
        path: "role/:id/bind-auth",
        component: () => import("@/pages/sys/role/bind-auth.vue"),
        name: "RoleBindAuth",
        meta: {
          title: "menu.bindAuth",
          hidden: true,
          roles: ["admin"]
        }
      },
      {
        path: "auth",
        component: () => import("@/pages/sys/auth/index.vue"),
        name: "SysAuth",
        meta: {
          hidden: true, // 暂时不放开菜单
          title: "menu.authManager",
          roles: ["admin"]
        }
      }
    ]
  }
]

export default sysManageRoutes
