# fast-web

fast-web 是 [fast-server](https://github.com/pengxianggui/fast-parent) 的配套前端项目，基于 Vue 3 + Vite + TypeScript + Element Plus 构建，内置了完整的后台管理功能开箱即用。

## 核心特性

- 🧩 **fast-crud** — 自研 CRUD 组件库，零配置实现增删改查
- 🔐 **认证与鉴权** — Token 认证 + 前后端双重权限控制
- 👥 **RBAC 数据维护** — 用户/角色/权限全链路管理
- 🌍 **国际化** — vue-i18n 中英双语，模块化翻译管理
- 🎨 **主题切换** — 默认/暗黑/深蓝三种主题
- ⚙️ **系统设置** — 布局模式、功能开关等可配置项
- 👤 **个人中心** — 用户信息编辑与密码修改

## 技术栈

| 类别     | 技术                                            |
| -------- | ----------------------------------------------- |
| 框架     | Vue 3 (Composition API)                         |
| 构建     | Vite                                            |
| 语言     | TypeScript                                      |
| UI       | Element Plus                                    |
| 状态管理 | Pinia                                           |
| 路由     | Vue Router                                      |
| HTTP     | Axios                                           |
| 国际化   | vue-i18n                                        |
| CRUD     | [fast-crud-ui3](http://fastcrud-doc.pengxg.cc/) |
| CSS      | SCSS + UnoCSS                                   |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器（默认端口 3333）
npm run dev

# 构建生产包
npm run build

# 类型检查
npx vue-tsc --noEmit

# 代码检查与修复
npm run lint
```

## fast-crud

fast-crud 是本项目核心依赖的自研 CRUD 组件库，旨在通过声明式配置快速实现数据表的增删改查，告别重复的表格/表单/弹窗代码。

**文档地址：** [http://fastcrud-doc.pengxg.cc/](http://fastcrud-doc.pengxg.cc/)

### 基本用法

以用户管理页面为例，只需定义 `FastTableOption` 和列配置即可获得完整的 CRUD 功能：

```vue
<script setup lang="ts">
import { FastTableOption } from "fast-crud-ui3"

const tableOption = reactive(new FastTableOption({
  baseUrl: `/user`,
  createTimeField: "createTime",
  style: { flexHeight: true }
}))
</script>

<template>
  <fast-table :option="tableOption">
    <fast-table-column prop="id" label="ID" width="120" />
    <fast-table-column-input prop="username" label="用户名" required editable="insert" />
    <fast-table-column-input prop="phone" label="手机号" />
  </fast-table>
</template>
```

`FastTableOption` 通过 `baseUrl` 自动对接后端 RESTful 接口，内置分页查询、新增、编辑、删除等标准操作。列组件（如 `fast-table-column-input`、`fast-table-column-date-picker`）同时负责表格展示和表单编辑的渲染，支持 `editable`、`required`、`filter` 等属性控制行为。

更多配置项和高级用法请参考 [fast-crud 文档](http://fastcrud-doc.pengxg.cc/)。

## 认证与鉴权

### Token 认证

- 登录成功后，后端返回 JWT Token，前端存储于 localStorage
- 所有请求通过 Axios 拦截器自动携带 `Authorization: Bearer <token>` 头
- Token 过期（401）时自动登出并跳转登录页
- 路由守卫在每次导航前校验 Token 有效性

### 前端权限控制

项目提供两层权限粒度：

**角色级（v-role / checkRole）** — 控制哪些角色可以看到元素：

```vue
<!-- 指令方式 -->
<el-button v-role="['admin']">
仅管理员可见
</el-button>

<!-- 函数方式（适用于动态渲染场景如 el-tab-pane） -->
<el-tab-pane v-if="checkRole(['admin'])" label="Admin" />
```

**权限码级（v-auth / checkAuth）** — 控制具体操作权限：

```vue
<!-- 指令方式 -->
<el-button v-auth="['user:add', 'user:edit']">
新增/编辑
</el-button>

<!-- 函数方式 -->
<el-tab-pane v-if="checkAuth(['user:delete'])" label="删除" />
```

> **注意：** `el-tab-pane`、`el-table-column` 等动态渲染 DOM 的场景不适合使用 `v-role` / `v-auth` 指令，应使用 `v-if` + `checkRole()` / `checkAuth()` 替代。

### 路由级权限

动态路由根据用户角色过滤生成，未授权的路由不会被注册。详见 [permission store](src/pinia/stores/permission.ts) 中的 `setRoutes` 方法。

## RBAC 数据维护

系统管理模块提供完整的 RBAC（基于角色的访问控制）数据维护能力：

| 页面     | 路径        | 功能                |
| -------- | ----------- | ------------------- |
| 用户管理 | `/sys/user` | 用户 CRUD、绑定角色 |
| 角色管理 | `/sys/role` | 角色 CRUD、绑定权限 |
| 权限管理 | `/sys/auth` | 模块树 + 权限 CRUD  |

数据关系：**用户 → 角色 → 权限**，支持多对多绑定。

权限管理页面采用左右布局：左侧为模块树（支持增删改），右侧为当前模块下的权限列表，切换模块自动刷新权限数据。

## 国际化

项目使用 vue-i18n 实现中英双语支持，语言偏好持久化存储于 localStorage。

### 翻译文件结构

```
src/
├── i18n/
│   ├── index.ts              # i18n 初始化 + 模块加载策略
│   └── locales/
│       ├── zh-CN.js           # 全局中文翻译（菜单、通用、设置等）
│       └── en.js              # 全局英文翻译
└── pages/
    ├── login/
    │   └── i18n-config.ts     # 登录页专属翻译
    ├── sys/
    │   ├── user/i18n-config.ts
    │   ├── role/i18n-config.ts
    │   └── auth/i18n-config.ts
    ├── person-center/
    │   └── i18n-config.ts
    └── demo/
        └── i18n-config.ts
```

### 模块化加载策略

`i18n/index.ts` 通过 `import.meta.glob` 自动扫描 `pages/**/i18n-config.ts` 并深度合并到全局翻译中。**开发新页面时无需修改 `i18n/` 目录下的任何文件**，只需在页面目录下创建 `i18n-config.ts` 即可：

```ts
// src/pages/your-page/i18n-config.ts
import { LocaleEnum } from "@@/constants/app-key"

export default {
  [LocaleEnum.ZhCN]: {
    yourPage: {
      title: "你的页面"
      // ...
    }
  },
  [LocaleEnum.En]: {
    yourPage: {
      title: "Your Page"
      // ...
    }
  }
}
```

### 使用方式

```vue
<script setup>
const { t } = useI18n()
</script>

<template>
  <span>{{ t('yourPage.title') }}</span>
</template>
```

### 注意事项

1. **非组件文件中使用**：在路由守卫等非 setup 上下文中，不能使用 `useI18n()`，应使用 `i18n.global.t()`：

   ```ts
   import i18n from "@/i18n"

   const t = i18n.global.t as (key: string) => string
   t("menu.dashboard")
   ```

2. **翻译 key 命名**：全局翻译（`locales/` 下的文件）存放菜单、通用文案等共享内容；页面专属文案放在对应页面的 `i18n-config.ts` 中，以页面名作为顶层 key，避免冲突。

3. **新增语言**：如需新增语言支持，需在 `LocaleEnum`（`src/common/constants/app-key.ts`）中添加枚举值，并在 `i18n/index.ts` 的 `messages` 中注册对应翻译。

## 项目结构

```
src/
├── common/                    # 通用模块
│   ├── apis/                  # API 接口定义
│   ├── assets/                # 静态资源（图标等）
│   ├── composables/           # 组合式函数
│   ├── constants/             # 常量与枚举
│   ├── utils/                 # 工具函数（权限判断、存储等）
│   └── http/                  # Axios 封装
├── i18n/                      # 国际化
│   ├── index.ts               # 初始化 + 模块加载
│   └── locales/               # 全局翻译文件
├── layouts/                   # 布局组件
├── pages/                     # 页面模块
│   ├── dashboard/             # 首页
│   ├── login/                 # 登录
│   ├── sys/                   # 系统管理（用户/角色/权限）
│   ├── person-center/         # 个人中心
│   └── demo/                  # 功能演示
├── pinia/                     # 状态管理
├── plugins/                   # 插件（权限指令等）
├── router/                    # 路由配置
└── styles/                    # 全局样式
```

## 环境变量

| 变量               | 说明                     |
| ------------------ | ------------------------ |
| `VITE_BASE_URL`    | API 请求前缀             |
| `VITE_APP_API_URL` | 后端服务地址（代理目标） |
| `VITE_PUBLIC_PATH` | 构建公共路径             |

开发环境通过 Vite proxy 将 `VITE_BASE_URL` 前缀的请求代理到 `VITE_APP_API_URL`，避免跨域问题。
