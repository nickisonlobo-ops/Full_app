export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.config.errorHandler = (err, _instance, _info) => {
    if (err instanceof TypeError && String(err.message).includes('__vrv_devtools')) {
      return
    }
    console.error(err)
  }
})
