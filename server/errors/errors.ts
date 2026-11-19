import type { NuxtError } from 'nuxt/app';

export interface ServerErrorOptions extends Partial<NuxtError> {
  data: {
    code: ServerErrorCode,
    details?: unknown
  }
}

export const SERVER_ERROR_OPTIONS = {
  INVALID_PAGINATION_PARAM: {
    message: 'Некорректный параметр пагинации',
    status: 400,
    statusText: 'Bad Request',
    data: {
      code: 'INVALID_PAGINATION_PARAM'
    }
  },
  BAD_REQUEST: {
    message: 'Некорректный запрос',
    status: 400,
    statusText: 'Bad Request',
    data: {
      code: 'BAD_REQUEST'
    }
  }
} satisfies Record<ServerErrorCode, ServerErrorOptions>;


