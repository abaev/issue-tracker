import { type AppErrorOptions, APP_ERROR_OPTIONS } from '~/errors/errors.ts';

// Возвращает опции для createError() - достаточно передать name
export function appErrorOptions(options: AppErrorOptions): AppErrorOptions {
  const option = APP_ERROR_OPTIONS[options.data.code];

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