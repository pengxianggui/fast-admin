import type * as Users from "./type"
import { request } from "@/http/axios"

export function getCurrentUserApi() {
  return request<Users.CurrentUserResponseData>({
    url: "user/info",
    method: "get"
  })
}

export function getRolesOfUserApi(userId: number) {
  return request<Users.UserRolesResponseData>({
    url: `user/${userId}/roles`,
    method: "get"
  })
}

export function bindRolesToUserApi(userId: number, roleIds: number[]) {
  return request<Users.BindRolesResponseData>({
    url: `user/${userId}/roles`,
    method: "post",
    data: { roleIds }
  })
}

export function getAllRolesApi() {
  return request<Users.AllRolesResponseData>({
    url: "role/list",
    method: "get"
  })
}
