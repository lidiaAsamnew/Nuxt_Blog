// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app:{
    head:{
      charset:'utf-16',
      title: "Blogs post",
      viewport: "width=device-width, intial=scale=1",
    },
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules:["@nuxtjs/tailwindcss"],
})
