export interface LoginRequestData {
  /** admin 或 editor */
  username: string
  /** 密码 */
  password: string
  /** 验证码 */
  code?: string
}

export interface UserInfo {
  id: number
  username: string
  roles: string[]
  auths: string[]
}

export type CaptchaResponseData = ApiResponseData<string>

export type LoginResponseData = ApiResponseData<{ token: string, userInfo: UserInfo }>
