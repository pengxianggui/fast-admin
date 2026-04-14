<script setup lang="ts">
import type { ModuleTreeNode } from "@@/apis/auth/type.ts"
import type { PageQuery } from "fast-crud-ui3"
import * as AuthApi from "@@/apis/auth"
import { FastTable, FastTableOption, util } from "fast-crud-ui3"
import ModuleForm from "./module-form.vue"

const { t } = useI18n()

// 模块逻辑 ----------------------------------------------------------------------------
const rootModuleId = 1
const expandedKeys = ref<number[]>([])
const moduleTree = ref<ModuleTreeNode[]>([])
// 默认为根模块
const activeModuleId = ref<number | null>(rootModuleId)

/**
 * 加载模块树
 */
function loadModuleTree() {
  AuthApi.getModuleTreeData(rootModuleId).then((res) => {
    moduleTree.value = res.data ?? []
    if (moduleTree.value.length > 0) {
      expandedKeys.value = [rootModuleId]
    }
  })
}
function addModule(data: ModuleTreeNode) {
  util.openDialog({
    component: ModuleForm,
    props: {
      parentId: data.id
    },
    dialogProps: {
      title: t("common.createModule")
    }
  }).then(() => {
    loadModuleTree()
  })
}
function editModule(data: ModuleTreeNode) {
  util.openDialog({
    component: ModuleForm,
    props: {
      module: data
    },
    dialogProps: {
      title: t("common.createModule")
    }
  }).then(() => {
    loadModuleTree()
  })
}
function deleteModule(node: any, data: ModuleTreeNode) {
  ElMessageBox.confirm(t("common.deleteConfirm"), t("common.tip"), {
    confirmButtonText: t("common.confirm"),
    cancelButtonText: t("common.cancel"),
    type: "warning"
  }).then(() => {
    AuthApi.deleteModule(data.id).then(() => {
      ElMessage.success(t("common.deleteSuccess"))
      loadModuleTree()
    })
  })
}
function clickModule(data: ModuleTreeNode) {
  activeModuleId.value = data.id
  tableRef.value?.pageLoad(1)
}

// 权限逻辑 ----------------------------------------------------------------------------
const tableRef = useTemplateRef<InstanceType<typeof FastTable>>("tableRef")
const tableOption = reactive(new FastTableOption({
  context: this,
  baseUrl: `/auth`,
  createTimeField: "createTime",
  style: {
    flexHeight: true
  },
  condExtra: {
    moduleId: activeModuleId.value
  },
  beforeLoad({ query }: { query: PageQuery }) {
    const extra = query.extra as any
    if (activeModuleId.value) {
      extra.moduleId = activeModuleId.value
    } else {
      extra.moduleId = null
    }
    return Promise.resolve()
  },
  beforeInsert({ /* fatRows, rows, */ editRows }) {
    editRows.forEach((row: any) => {
      row.moduleId = activeModuleId.value
    })
    return Promise.resolve(editRows)
  }
}))

onMounted(() => {
  loadModuleTree()
})
</script>

<template>
  <div class="app-container module-page-container">
    <aside class="left-aside">
      <!--      <div class="aside-header">模块树</div> -->
      <div class="aside-content">
        <el-tree
          :data="moduleTree"
          :props="{ label: 'name' }"
          node-key="id"
          :default-expanded-keys="expandedKeys"
          highlight-current
          @node-click="clickModule"
        >
          <template #default="{ node, data }">
            <div class="custom-tree-node">
              <span>{{ node.label }}</span>
              <div class="node-button-group">
                <el-button type="primary" link @click.stop="addModule(data)">
                  <el-icon><Plus /></el-icon>
                </el-button>
                <el-button
                  style="margin-left: 4px"
                  type="primary"
                  link
                  @click.stop="editModule(data)"
                >
                  <el-icon><Edit /></el-icon>
                </el-button>
                <el-button
                  style="margin-left: 4px"
                  type="danger"
                  link
                  @click.stop="deleteModule(node, data)"
                >
                  <el-icon><Delete /></el-icon>
                </el-button>
              </div>
            </div>
          </template>
        </el-tree>
      </div>
    </aside>
    <main class="right-main">
      <FastTable ref="tableRef" :option="tableOption">
        <!--        <fast-table-column prop="id" label="ID" width="120" /> -->
        <fast-table-column prop="moduleName" :label="t('table.auth.moduleName')" width="130" />
        <fast-table-column-input prop="code" :label="t('table.auth.authCode')" width="180" required editable="insert" />
        <fast-table-column-input prop="name" :label="t('table.auth.authName')" width="180" :filter="0" required />
        <fast-table-column-textarea prop="description" :label="t('table.auth.description')" width="320" :show-length="20" />
        <fast-table-column prop="createName" :label="t('table.createName')" />
        <fast-table-column-date-picker prop="createTime" :label="t('table.createTime')" width="180" :editable="false" />
        <fast-table-column prop="updateName" :label="t('table.updateName')" />
        <fast-table-column-date-picker prop="updateTime" :label="t('table.updateTime')" width="180" :editable="false" />
      </FastTable>
    </main>
  </div>
</template>

<style scoped lang="scss">
.module-page-container {
  display: flex;
  gap: 10px; // 左右间距
  padding: 10px;
  background-color: #f5f7fa;
  /* 计算高度：100vh 减去顶部导航栏高度（v3-admin 默认约 84px - 100px） */
  height: calc(100vh - 100px);
  box-sizing: border-box;

  .left-aside {
    width: 260px;
    flex-shrink: 0; // 禁止被挤压
    background: #fff;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
    overflow: hidden;

    .aside-header {
      padding: 12px 16px;
      font-weight: bold;
      font-size: 14px;
      border-bottom: 1px solid #f0f0f0;
      color: #333;
    }

    .aside-content {
      flex: 1;
      padding: 10px;
      overflow-y: auto; // 树太长时内部滚动

      .custom-tree-node {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 14px;
        padding-right: 8px;

        .node-button-group {
          display: none;
        }

        &:hover {
          .node-button-group {
            display: block;
          }
        }
      }
    }
  }

  .right-main {
    flex: 1; // 占据剩余宽度
    min-width: 0; // 核心：防止被内部表格撑破
    background: #fff;
    border-radius: 8px;
    padding: 2px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
  }
}

/* 深度选择器：美化 Tree 的滚动条 */
:deep(.el-tree) {
  background: transparent;
}
</style>
