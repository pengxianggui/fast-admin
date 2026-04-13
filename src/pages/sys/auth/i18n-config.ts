import { LocaleEnum } from "@@/constants/app-key"

export default {
  [LocaleEnum.ZhCN]: {
    table: {
      auth: {
        moduleName: "模块",
        authCode: "权限编码",
        authName: "权限名",
        description: "描述"
      }
    },
    form: {
      moduleName: "模块名",
      moduleDescription: "模块描述"
    }
  },
  [LocaleEnum.En]: {
    table: {
      auth: {
        moduleName: "Module",
        authCode: "Permission Code",
        authName: "Permission Name",
        description: "Description"
      }
    },
    form: {
      moduleName: "Module Name",
      moduleDescription: "Module Description"
    }
  }
}
