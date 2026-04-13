import { LocaleEnum } from "@@/constants/app-key"

export default {
  [LocaleEnum.ZhCN]: {
    permission: {
      yourRole: "你的角色：",
      switchUser: "切换用户：",
      pageLevelDesc: "当前页面只有「Admin」角色可见，切换角色后将不能进入该页面",
      vRoleExample: "权限指令 v-role 示例",
      checkPermissionExample: "权限函数 checkPermission 示例",
      dynamicRenderTip: "Element Plus 的 el-tab-pane 和 el-table-column 以及其它动态渲染 DOM 的场景不适合使用 v-role/v-auth 这种情况下你可以通过 v-if + checkPermission 来实现"
    },
    demo: {
      unocssDesc: "该页面是一个 UnoCSS 的使用案例，其他页面依旧采用 Scss",
      recommendReading: "推荐阅读：重新构想原子化 CSS",
      level3CacheTip: "三级及其以上路由缓存功能默认关闭，需要请前往此配置文件中打开：",
      level2Route: "二级路由",
      level3Route: "三级路由",
      cacheTestPlaceholder: "输入任意字符测试缓存",
      fetchSelectDesc: "通过 composable 自动调用 api 后拿到 Select 组件需要的数据并传递给 Select 组件",
      selectExample: "Select 示例",
      selectV2Example: "Select V2 示例（如果数据量过多，可以选择该组件）",
      fullscreenLoadingDesc: "通过将要执行的函数传递给 composable，让 composable 自动开启全屏 loading，函数执行结束后自动关闭 loading",
      querySuccess: "查询成功",
      queryFail: "查询失败",
      errorLoading: "即将发生错误...",
      successMessage: "{message}，传参为 {params}",
      watermarkDesc: "通过调用 composable 开启或关闭水印，支持局部、全局、自定义样式（颜色、透明度、字体大小、字体、倾斜角度等），并自带防御（防删、防隐藏）和自适应功能",
      createLocalWatermark: "创建局部水印",
      createLocalWatermarkNoDefense: "创建无防御局部水印",
      clearLocalWatermark: "清除局部水印",
      createGlobalWatermark: "创建全局水印",
      createGlobalWatermarkNoDefense: "创建无防御全局水印",
      clearGlobalWatermark: "清除全局水印",
      localWatermark: "局部水印",
      globalWatermark: "全局水印",
      localWatermarkNoDefense: "没有防御功能的局部水印",
      globalWatermarkNoDefense: "没有防御功能的全局水印"
    },
    form: {
      pleaseSelect: "请选择"
    }
  },
  [LocaleEnum.En]: {
    permission: {
      yourRole: "Your roles: ",
      switchUser: "Switch user: ",
      pageLevelDesc: "This page is only visible to the Admin role. You will not be able to access it after switching roles.",
      vRoleExample: "v-role Directive Example",
      checkPermissionExample: "checkPermission Function Example",
      dynamicRenderTip: "Element Plus el-tab-pane, el-table-column and other dynamically rendered DOM scenarios are not suitable for v-role/v-auth. In such cases, you can use v-if + checkPermission instead."
    },
    demo: {
      unocssDesc: "This page is a UnoCSS demo, other pages still use Scss",
      recommendReading: "Recommended: Reimagining Atomic CSS",
      level3CacheTip: "Level 3+ route caching is disabled by default. To enable it, go to the config file:",
      level2Route: "Level 2 Route",
      level3Route: "Level 3 Route",
      cacheTestPlaceholder: "Enter any text to test caching",
      fetchSelectDesc: "Automatically call the API via composable to get the data needed by the Select component and pass it to the Select component",
      selectExample: "Select Example",
      selectV2Example: "Select V2 Example (Use this component if there is too much data)",
      fullscreenLoadingDesc: "Pass the function to be executed to the composable, which will automatically enable fullscreen loading and close it when the function finishes",
      querySuccess: "Query Success",
      queryFail: "Query Fail",
      errorLoading: "Error is about to happen...",
      successMessage: "{message}, params: {params}",
      watermarkDesc: "Enable or disable watermark by calling composable. Supports local, global, custom styles (color, opacity, font size, font, tilt angle, etc.), with built-in defense (anti-delete, anti-hide) and adaptive features",
      createLocalWatermark: "Create Local Watermark",
      createLocalWatermarkNoDefense: "Create Local Watermark (No Defense)",
      clearLocalWatermark: "Clear Local Watermark",
      createGlobalWatermark: "Create Global Watermark",
      createGlobalWatermarkNoDefense: "Create Global Watermark (No Defense)",
      clearGlobalWatermark: "Clear Global Watermark",
      localWatermark: "Local Watermark",
      globalWatermark: "Global Watermark",
      localWatermarkNoDefense: "Local Watermark without Defense",
      globalWatermarkNoDefense: "Global Watermark without Defense"
    },
    form: {
      pleaseSelect: "Please select"
    }
  }
}
