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
    'nuxt-auth-utils',
    'nuxt-nodemailer',
    '@nuxt/ui'
  ],
  nodemailer: {
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: '',
      pass: '',
    }
  },

  routeRules: {
    '/': {appLayout: 'default'},
    '/admin': {appLayout: 'admin'},
    '/admin/**': {appLayout: 'admin'}
  }
})