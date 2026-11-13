import type { ZodError } from 'zod';

export function schemaErrors(error: ZodError): Array<{ field: string, message: string }> {
  return error.issues.map((issue) => ({
    field: issue.path.join('.'),
    message: issue.message,
  }));
}