// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/i18n', '@nuxt/image'],

  alias: {
    '#data': fileURLToPath(new URL('./data', import.meta.url))
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
        }
      ]
    }
  },

  // Nuxt 3+ equivalent of target: 'static'
  ssr: true,

  routeRules: {
    '/': { redirect: '/site-for-your-business' }
  },

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      routes: [
        '/site-for-your-business',
        '/uk/site-for-your-business',
        '/kontakt',
        '/uk/kontakt'
      ]
    }
  },

  i18n: {
    locales: [
      { code: 'pl', language: 'pl-PL', name: 'Polski', file: 'pl.json' },
      { code: 'uk', language: 'uk-UA', name: 'Українська', file: 'uk.json' }
    ],
    defaultLocale: 'pl',
    strategy: 'prefix_except_default',
    langDir: '.',
    customRoutes: 'config',
    pages: {
      index: {
        pl: '/site-for-your-business',
        uk: '/site-for-your-business'
      },
      kontakt: {
        pl: '/kontakt',
        uk: '/kontakt'
      }
    },
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    }
  },

  image: {
    quality: 80,
    format: ['webp']
  }
})
