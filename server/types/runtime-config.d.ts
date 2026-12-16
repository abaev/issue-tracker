import type { CookieSerializeOptions } from 'cookie-es';

type AppCookieOptions = {
  httpOnly: boolean
  secure: boolean
  sameSite: NonNullable<CookieSerializeOptions['sameSite']>
  path: string
  maxAge: number
}

declare module 'nuxt/schema' {
  interface RuntimeConfig {
    auth: {
      cookies: {
        access: AppCookieOptions
        refresh: AppCookieOptions
      },
      refreshTokenGracePeriod: number
    }
  }
}