import type { NuxtError } from "#app";

export const APP_ERROR_OPTIONS = {
  'invalidRouteParamError': {
    name: 'InvalidRouteParamError',
    message: 'Некорретный параметр URL',
    statusText: 'Invalid route param error'
  }
} satisfies Record<string, Partial<NuxtError>>;