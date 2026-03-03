import type { App } from "vue"
import FastCrudUI from "fast-crud-ui3"
import { instance } from "@/http/axios.ts"
import { router } from "@/router"

export function installFastCrud(app: App) {
  app.use(FastCrudUI, {
    $http: instance,
    $router: router
  })
}
