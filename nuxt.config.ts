export default defineNuxtConfig({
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
      }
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
  modules: ['@nuxthub/core', '@nuxt/ui', '@vueuse/nuxt/module'],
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
  }
})
