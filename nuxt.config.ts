// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      meta: [
        { name: 'theme-color', content: '#05080F' },
      ],
    },
  },
  vite: {
    define: {
      __VUE_PROD_DEVTOOLS__: 'false',
    },
  },
})