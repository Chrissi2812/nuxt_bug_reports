// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/i18n'],
  i18n: {
    defaultLocale: 'en',
    locales: [
      {
        code: 'en',
        file: 'en-US.json',
      },
      {
        code: 'de',
        file: 'de-DE.json',
      },
    ],
  },
  experimental: {
    typedPages: true,
  }
})
