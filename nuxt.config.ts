// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  runtimeConfig: {
    public: {
      pagination: {
        maxRows: 100
      },
      issues: {
        pagination: {
          rows: 20
        }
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
