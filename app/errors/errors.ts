import type { NuxtError } from "#app";

export interface AppErrorOptions extends Partial<NuxtError> {
  data: {
    code: AppErrorCode,
    details?: unknown
  }
};

export const APP_ERROR_OPTIONS = {
  'INVALID_ROUTE_PARAM': {
    message: 'Некорретный параметр URL',
    statusText: 'Invalid route param',
    data: {
      code: 'INVALID_ROUTE_PARAM'
    }
  },
  'RESPONSE_DATA_ERROR': {
    message: 'Некорретные данные в ответе',
    statusText: 'Invalid response data',
    data: {
      code: 'RESPONSE_DATA_ERROR'
    }
  }
} satisfies Record<AppErrorCode, AppErrorOptions>;

