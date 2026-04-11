import type { App, Directive } from "vue"
import { isArray } from "@@/utils/validate"
import { useUserStore } from "@/pinia/stores/user"

/**
 * @name 权限指令: 指定角色可访问
 * @description 和权限判断函数 checkPermission 功能类似
 */
const role: Directive = {
  mounted(el, binding) {
    const { value: permissionRoles } = binding
    const { roles } = useUserStore()
    if (isArray(permissionRoles) && permissionRoles.length > 0) {
      const hasPermission = roles.some(role => permissionRoles.includes(role))
      hasPermission || el.parentNode?.removeChild(el)
    } else {
      throw new Error(`参数必须是一个数组且长度大于 0，参考：v-role="['admin', 'editor']"`)
    }
  }
}

/**
 * @name 权限指令: 指定角色可访问
 * @description 和权限判断函数 checkPermission 功能类似
 */
const auth: Directive = {
  mounted(el, binding) {
    const { value: permissionAuths } = binding
    const { auths } = useUserStore()
    if (isArray(permissionAuths) && permissionAuths.length > 0) {
      const hasPermission = auths.some(auth => permissionAuths.includes(auth))
      hasPermission || el.parentNode?.removeChild(el)
    } else {
      throw new Error(`参数必须是一个数组且长度大于 0，参考：v-auths="['user:add', 'user:edit']"`)
    }
  }
}

export function installPermissionDirective(app: App) {
  app.directive("role", role)
  app.directive("auth", auth)
}
