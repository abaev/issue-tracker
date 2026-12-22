export default defineNuxtConfig({
  app: {
    head: {
      title: 'Issue tracker', 
      htmlAttrs: {
        lang: 'ru',
      },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/icons/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },

  runtimeConfig: {
    jwtSecret: '',
    auth: {
      cookies: {
        access: {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: 15 * 60
        },
        refresh: {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: 7 * 24 * 60 * 60
        }
      },
      refreshTokenGracePeriod: 10000 /* Время, в течение которого можно предъявить предыудщий refresh-токен, мс */
    },
    public: {
      pagination: {
        maxRows: 100
      },
      issues: {
        pagination: {
          rows: 20
        }
      },
      ui: {
        loadingDelay: 200 /* Задержка перед отображением состояния загрузки, мс*/
      }
    }
  },
  modules: ['@nuxthub/core', '@nuxt/ui', '@vueuse/nuxt/module', '@nuxtjs/i18n'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  hub: {
    // NuxtHub options
    db: 'sqlite'
  },
  nitro: {
    experimental: {
      tasks: true
    }
  },
  vite: {
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        'zod',
      ]
    }
  },
  components: [
    {
      path: '~/components',
      pathPrefix: false
    },
  ],
  css: ['~/assets/css/main.css'],
  ui: {
    theme: {
      colors: [
        'primary',
        'secondary',
        'info',
        'success',
        'warning',
        'error',

        'issue-status-open',
        'issue-status-in-progress'
      ]
    }
  },
  i18n: {
    defaultLocale: 'ru',
    strategy: 'no_prefix',
    locales: [
      {
        code: 'ru',
        language: 'ru-RU',
        file: 'ru.json',
      },
    ],
  },
})
