export interface RoleItem {
  id: number
  code: string
  name: string
  description: string
}

export interface ChangePasswordParams {
  oldPassword: string
  newPassword: string
}

export interface UpdateProfileParams {
  phone: string
  email: string
  realName: string
  nickName: string
}

export interface UserProfile {
  id: number
  username: string
  phone: string
  email: string
  realName: string
  nickName: string
  roles: string[]
  auths: string[]
  createName: string
  createTime: string
  updateName: string
  updateTime: string
}

export type CurrentUserResponseData = ApiResponseData<UserProfile>
export type UserRolesResponseData = ApiResponseData<RoleItem[]>
export type AllRolesResponseData = ApiResponseData<RoleItem[]>
export type BindRolesResponseData = ApiResponseData<null>
export type ChangePasswordResponseData = ApiResponseData<null>
export type UpdateProfileResponseData = ApiResponseData<null>
