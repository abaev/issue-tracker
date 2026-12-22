export const SERVER_ERROR_CODES = [
  'INVALID_PAGINATION_PARAM',
  'BAD_REQUEST',
  'INVALID_ARGUMENT',
  'ISSUE_NOT_FOUND',
  'CREATE_USER_EXIST',
  'USER_NOT_FOUND',
  'UNAUTHORIZED',
  'FORBIDDEN',
  'UNKNOWN',
  'CONFLICT',
  'ABORTED',
  'NOT_FOUND'
] as const;

export type ServerErrorCode = typeof SERVER_ERROR_CODES[number];

export const APP_ERROR_CODES = ['INVALID_ROUTE_PARAM', 'RESPONSE_DATA_ERROR'] as const;
export type AppErrorCode = typeof APP_ERROR_CODES[number];