import { LocaleEnum } from "@@/constants/app-key"

export default {
  [LocaleEnum.ZhCN]: {
    login: {
      username: "用户名",
      password: "密码",
      login: "登 录",
      usernameRequired: "请输入用户名",
      passwordRequired: "请输入密码",
      validationFailed: "表单校验不通过"
    }
  },
  [LocaleEnum.En]: {
    login: {
      username: "Username",
      password: "Password",
      login: "Login",
      usernameRequired: "Please enter username",
      passwordRequired: "Please enter password",
      validationFailed: "Form validation failed"
    }
  }
}
