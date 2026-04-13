import { LocaleEnum } from "@@/constants/app-key"

export default {
  [LocaleEnum.ZhCN]: {
    table: {
      user: {
        username: "用户名",
        phone: "手机号",
        realName: "姓名",
        nickName: "昵称",
        bindRoles: "绑定角色",
        bindRolesTitle: "为用户绑定角色:{username}"
      }
    }
  },
  [LocaleEnum.En]: {
    table: {
      user: {
        username: "Username",
        phone: "Phone",
        realName: "Real Name",
        nickName: "Nickname",
        bindRoles: "Set Roles",
        bindRolesTitle: "Set roles for user:{username}"
      }
    }
  }
}
