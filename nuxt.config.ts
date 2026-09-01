// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from "@tailwindcss/vite";


export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  vite: {
    plugins: [tailwindcss()]
  },
  css: ["~/assets/css/global.css"],
  modules: [
    '@nuxt/fonts',
    '@nuxt/image',
    'nuxt-auth-utils'
  ]
})