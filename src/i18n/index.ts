import { LocaleEnum } from "@@/constants/app-key"
import { getLang } from "@@/utils/local-storage"
import { createI18n } from "vue-i18n"
import en from "./locales/en"
import zhCn from "./locales/zh-CN"

function isPlainObject(val: unknown): val is Record<string, any> {
  return Object.prototype.toString.call(val) === "[object Object]"
}

function deepMerge(target: Record<string, any>, source: Record<string, any>): Record<string, any> {
  for (const key of Object.keys(source)) {
    if (isPlainObject(source[key]) && isPlainObject(target[key])) {
      deepMerge(target[key], source[key])
    } else {
      target[key] = source[key]
    }
  }
  return target
}

const pageModules = import.meta.glob("../pages/**/i18n-config.ts", { eager: true })

function loadPageMessages(locale: string): Record<string, any> {
  const messages: Record<string, any> = {}
  for (const path in pageModules) {
    const mod = pageModules[path] as { default?: Record<string, Record<string, any>> }
    if (mod.default?.[locale]) {
      deepMerge(messages, mod.default[locale])
    }
  }
  return messages
}

const messages = {
  [LocaleEnum.ZhCN]: deepMerge({ ...zhCn }, loadPageMessages(LocaleEnum.ZhCN)),
  [LocaleEnum.En]: deepMerge({ ...en }, loadPageMessages(LocaleEnum.En))
}

const i18n = createI18n({
  legacy: false,
  locale: getLang() === LocaleEnum.En ? LocaleEnum.En : LocaleEnum.ZhCN,
  fallbackLocale: LocaleEnum.ZhCN,
  messages
})

export default i18n
