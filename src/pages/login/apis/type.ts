import type { UserProfile } from "@@/apis/users/type.ts"

export interface LoginRequestData {
  username: string
  password: string
  code?: string
}
export type CaptchaResponseData = ApiResponseData<string>

export type LoginResponseData = ApiResponseData<{ token: string, userInfo: UserProfile }>
