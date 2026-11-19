import { SERVER_ERROR_OPTIONS, type ServerErrorOptions  } from '#server/errors/errors.ts';

// Возвращает опции для createError() - достаточно передать data.code
export function serverErrorOptions(options: ServerErrorOptions): ServerErrorOptions {
  const option = SERVER_ERROR_OPTIONS[options.data.code];

  let result = {
    ...option,
    ...options,
    data: {
      ...option.data,
      ...options.data
    }
  };

  return result;
}

