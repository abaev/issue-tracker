// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxthub/core'],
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
  components: [
    {
      path: '~/components',
      pathPrefix: false
    },
  ],
})
