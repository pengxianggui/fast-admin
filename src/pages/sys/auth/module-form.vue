<script setup lang="ts">
import type { Module } from "@@/apis/auth/type.ts"
import type { FormInstance } from "element-plus"
import * as AuthApi from "@@/apis/auth"
import { ref, watch } from "vue"

interface Props {
  module?: Module | null
  parentId?: number | null
}

const props = defineProps<Props>()
const emit = defineEmits(["ok", "cancel"])
const formRef = useTemplateRef<FormInstance>("formRef")
const module = ref<Module>({
  id: null as any,
  parentId: props.parentId ?? null,
  name: "",
  description: ""
})

watch(() => props.module, (val) => {
  if (val) {
    module.value = { ...val }
  } else {
    module.value = { id: null as any, parentId: props.parentId ?? null, name: "", description: "" }
  }
  // 切换数据时，清除之前的校验报错
  formRef.value?.clearValidate()
}, { immediate: true })

function handleSubmit() {
  if (!formRef.value) return
  formRef.value.validate((valid) => {
    if (valid) {
      AuthApi.saveModule(module.value).then(() => {
        ElMessage.success(`${module.value.id ? "更新" : "添加"}成功`)
        emit("ok", { ...module.value })
      })
    }
  })
}
function handleCancel() {
  emit("cancel")
}
</script>

<template>
  <el-form ref="formRef" :model="module" label-width="100px">
    <el-form-item label="模块名" prop="name" required>
      <el-input v-model="module.name" />
    </el-form-item>
    <el-form-item label="模块描述" prop="description">
      <el-input v-model="module.description" />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="handleSubmit">
        提交
      </el-button>
      <el-button @click="handleCancel">
        取消
      </el-button>
    </el-form-item>
  </el-form>
</template>

<style scoped lang="scss">

</style>
