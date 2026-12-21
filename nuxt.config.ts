// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss', '@nuxt/image'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    cdnURL: "./",
  },
  image: {
    providers: {
      relative: {
        name: "relative", // optional value to overrider provider name
        provider: "~/providers/relative.ts", // Path to custom provider
      },
    },
    provider: "relative",
  },
  router: {
    options: {
      scrollBehaviorType: "smooth",
    },
  },
})
