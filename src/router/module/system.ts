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
      elIcon: "Setting"
    },
    children: [
      {
        path: "user",
        component: () => import("@/pages/sys/user/index.vue"),
        name: "SysUser",
        meta: {
          title: "menu.userManager"
        }
      },
      {
        path: "user/:id/bind-role",
        component: () => import("@/pages/sys/user/bind-role.vue"),
        name: "UserBindRole",
        meta: {
          title: "menu.bindRole",
          hidden: true
        }
      },
      {
        path: "role",
        component: () => import("@/pages/sys/role/index.vue"),
        name: "SysRole",
        meta: {
          title: "menu.roleManager"
        }
      },
      {
        path: "role/:id/bind-auth",
        component: () => import("@/pages/sys/role/bind-auth.vue"),
        name: "RoleBindAuth",
        meta: {
          title: "menu.bindAuth",
          hidden: true
        }
      },
      {
        path: "auth",
        component: () => import("@/pages/sys/auth/index.vue"),
        name: "SysAuth",
        meta: {
          title: "menu.authManager"
        }
      }
    ]
  }
]

export default sysManageRoutes
