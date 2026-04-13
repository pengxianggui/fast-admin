import { LocaleEnum } from "@@/constants/app-key"
import { getLang } from "@@/utils/local-storage"
import { createI18n } from "vue-i18n"
import en from "./locales/en.json"
import zhCn from "./locales/zh-CN.json"

const i18n = createI18n({
  legacy: false,
  locale: getLang() === LocaleEnum.En ? LocaleEnum.En : LocaleEnum.ZhCN,
  fallbackLocale: LocaleEnum.ZhCN,
  messages: {
    [LocaleEnum.ZhCN]: zhCn,
    [LocaleEnum.En]: en
  }
})

export default i18n
