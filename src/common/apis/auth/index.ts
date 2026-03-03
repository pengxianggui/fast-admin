import type * as Auths from "./type"
import type { Module } from "./type"
import { request } from "@/http/axios"

/**
 * 获取权限树
 * @param moduleId 父级模块ID
 * @param includeSelf 是否包含自身
 */
export function getModuleTreeData(moduleId: number | null, includeSelf: boolean = true) {
  return request<Auths.ModuleTreeResponseData>({
    url: "module/tree",
    method: "get",
    params: { moduleId, includeSelf }
  })
}

/**
 * 保存模块: 新增/更新
 * @param data
 */
export function saveModule(data: Module) {
  return request<ApiResponseData<any>>({
    url: `module/${data.id ? "update" : "insert"}`,
    method: "post",
    data
  })
}

export function deleteModule(id: number) {
  return request<ApiResponseData<any>>({
    url: "module/delete",
    method: "post",
    data: {
      id
    }
  })
}
