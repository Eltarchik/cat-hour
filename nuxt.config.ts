import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  srcDir: 'src/',
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['@/app/styles/main.css'],
  vite: {
    plugins: [
      tailwindcss()
    ]
  }
})
