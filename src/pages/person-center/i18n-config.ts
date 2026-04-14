import { LocaleEnum } from "@@/constants/app-key"

export default {
  [LocaleEnum.ZhCN]: {
    personCenter: {
      basicInfo: "基本信息",
      username: "用户名",
      phone: "手机号",
      email: "邮箱",
      realName: "姓名",
      nickName: "昵称",
      roles: "角色",
      editBasicInfo: "编辑信息",
      changePassword: "修改密码",
      oldPassword: "原密码",
      newPassword: "新密码",
      confirmPassword: "确认密码",
      oldPasswordPlaceholder: "请输入原密码",
      newPasswordPlaceholder: "请输入新密码",
      confirmPasswordPlaceholder: "请再次输入新密码",
      passwordMismatch: "两次输入的密码不一致",
      passwordMinLength: "密码长度不能少于6位",
      passwordRequired: "请输入密码",
      operationLog: "操作日志",
      operationLogDesc: "该功能正在开发中，敬请期待...",
      submit: "提交修改",
      cancel: "取消",
      loadFailed: "加载用户信息失败"
    }
  },
  [LocaleEnum.En]: {
    personCenter: {
      basicInfo: "Basic Info",
      username: "Username",
      phone: "Phone",
      email: "Email",
      realName: "Real Name",
      nickName: "Nickname",
      roles: "Roles",
      editBasicInfo: "Edit Info",
      changePassword: "Change Password",
      oldPassword: "Current Password",
      newPassword: "New Password",
      confirmPassword: "Confirm Password",
      oldPasswordPlaceholder: "Enter current password",
      newPasswordPlaceholder: "Enter new password",
      confirmPasswordPlaceholder: "Re-enter new password",
      passwordMismatch: "Passwords do not match",
      passwordMinLength: "Password must be at least 6 characters",
      passwordRequired: "Please enter password",
      operationLog: "Operation Log",
      operationLogDesc: "This feature is under development, stay tuned...",
      submit: "Submit",
      cancel: "Cancel",
      loadFailed: "Failed to load user info"
    }
  }
}
