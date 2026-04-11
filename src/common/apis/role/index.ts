import type { RoleWithAuths } from "./type"
import { request } from "@/http/axios"

/**
 * 获取角色和角色拥有的权限
 * @param roleId 角色ID
 */
export function getRoleWithAuths(roleId: number) {
  return request<ApiResponseData<RoleWithAuths>>({
    url: `role/${roleId}/with-auths`,
    method: "get"
  })
}
