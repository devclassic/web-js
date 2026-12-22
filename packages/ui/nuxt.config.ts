// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: true,
  css: ['~/assets/css/base.css'],
  devServer: {
    port: 5000,
  },
  runtimeConfig: {
    public: {
      baseApi: 'http://localhost:2222',
    },
  },
})
