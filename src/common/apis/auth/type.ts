export interface Module {
  id: number
  parentId: number | null
  name: string
  description: string
}

export interface ModuleTreeNode extends Module {
  children: ModuleTreeNode[]
}

export type ModuleTreeResponseData = ApiResponseData<ModuleTreeNode[]>
