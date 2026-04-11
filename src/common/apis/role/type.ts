export interface Role {
  id: number
  code: string
  name: string
  description: string
}

export interface RoleWithAuths extends Role {
  auths: string[]
}
