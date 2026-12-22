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
  INVALID_ARGUMENT: {
    message: 'Некорректный аргумент',
    status: 400,
    statusText: 'Bad Request',
    data: {
      code: 'INVALID_ARGUMENT'
    }
  },
  BAD_REQUEST: {
    message: 'Некорректный запрос',
    status: 400,
    statusText: 'Bad Request',
    data: {
      code: 'BAD_REQUEST'
    }
  },
  ISSUE_NOT_FOUND: {
    message: 'Задача не найдена',
    status: 404,
    statusText: 'Not Found',
    data: {
      code: 'ISSUE_NOT_FOUND'
    }
  },
  CREATE_USER_EXIST: {
    message: 'Пользователь уже существует',
    status: 409,
    statusText: 'Conflict',
    data: {
      code: 'CREATE_USER_EXIST'
    }
  },
  USER_NOT_FOUND: {
    message: 'Пользователь не найден',
    status: 401,
    statusText: 'Unauthorized',
    data: {
      code: 'USER_NOT_FOUND'
    }
  },
  UNAUTHORIZED: {
    message: 'Не авторизован',
    status: 401,
    statusText: 'Unauthorized',
    data: {
      code: 'UNAUTHORIZED'
    }
  },
  FORBIDDEN: {
    message: 'Запрещено',
    status: 403,
    statusText: 'Forbidden',
    data: {
      code: 'FORBIDDEN'
    }
  },
  UNKNOWN: {
    message: 'Неизвестная ошибка',
    status: 500,
    statusText: 'Unknown Error',
    data: {
      code: 'UNKNOWN'
    }
  },
  CONFLICT: {
    message: 'Конфликт',
    status: 409,
    statusText: 'Conflict',
    data: {
      code: 'CONFLICT'
    }
  },
  ABORTED: {
    message: 'Прервано',
    status: 409,
    statusText: 'AbortError',
    data: {
      code: 'ABORTED'
    }
  },
  NOT_FOUND: {
    message: 'Не найдено',
    status: 404,
    statusText: 'Not Found',
    data: {
      code: 'NOT_FOUND'
    }
  }
} satisfies Record<ServerErrorCode, ServerErrorOptions>;


