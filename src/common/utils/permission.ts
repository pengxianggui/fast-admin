import { isArray } from "@@/utils/validate"
import { useUserStore } from "@/pinia/stores/user"

/** 全局权限判断函数，和权限指令 v-role 功能类似 */
export function checkRole(permissionRoles: string[]): boolean {
  if (isArray(permissionRoles) && permissionRoles.length > 0) {
    const { roles } = useUserStore()
    return roles.some(role => permissionRoles.includes(role))
  } else {
    console.error("参数必须是一个数组且长度大于 0，参考：checkRole(['admin', 'editor'])")
    return false
  }
}

/** 全局权限判断函数，和权限指令 v-auth 功能类似 */
export function checkAuth(permissionAuths: string[]): boolean {
  if (isArray(permissionAuths) && permissionAuths.length > 0) {
    const { auths } = useUserStore()
    return auths.some(auth => permissionAuths.includes(auth))
  } else {
    console.error("参数必须是一个数组且长度大于 0，参考：checkAuth(['user:add', 'user:edit'])")
    return false
  }
}
