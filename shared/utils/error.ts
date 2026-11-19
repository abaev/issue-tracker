import type { ZodError } from 'zod';

export function schemaErrors(error: ZodError): Array<{ field: string, message: string }> {
  console.log(error.issues);
  return error.issues.map((issue) => ({
    field: issue.path.join('.'),
    message: issue.message,
  }));
}

// Равен ли error.data.code или error.data.data.code переданному code
export function hasErrorCode(
  error: unknown,
  code: ServerErrorCode | AppErrorCode
): error is Error & { data: { code: ServerErrorCode | AppErrorCode } } {
  if(!(error instanceof Error)
    || !objectHasOwnProperty(error, 'data')
    || typeof error.data !== 'object'
    || error.data === null) {
   
    return false;
  }

  let data;

  if(objectHasOwnProperty(error.data, 'data') && typeof error.data.data === 'object' && error.data.data !== null) {
    data = error.data.data;
  
  } else data = error.data;

  return (objectHasOwnProperty(data, 'code') && data.code === code);
}