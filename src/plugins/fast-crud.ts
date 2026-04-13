import type { LocaleEnum } from "@@/constants/app-key"
import type { App } from "vue"
import { getLang } from "@@/utils/local-storage.ts"
import FastCrudUI from "fast-crud-ui3"
import { instance } from "@/http/axios.ts"
import { router } from "@/router"

export function installFastCrud(app: App) {
  const locale = getLang() as LocaleEnum
  app.use(FastCrudUI, {
    $http: instance,
    $router: router,
    i18n: {
      locale
    }
  })
}
