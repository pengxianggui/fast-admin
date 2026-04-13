export interface RoleItem {
  id: number
  code: string
  name: string
  description: string
}

export type CurrentUserResponseData = ApiResponseData<{ id: number, username: string, roles: string[], auths: string[] }>
export type UserRolesResponseData = ApiResponseData<RoleItem[]>
export type AllRolesResponseData = ApiResponseData<RoleItem[]>
export type BindRolesResponseData = ApiResponseData<null>
