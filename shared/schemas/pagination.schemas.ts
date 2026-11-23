import { z } from 'zod';

export function createPaginationSchema(maxRows: number) {
  return z.toZod<Pagination>()(z.object({
    page: z.int('Должно быть целым числом').positive('Должно быть положительным числом'),
    rows: z.int('Должно быть целым числом')
      .positive('Должно быть положительным числом')
      .max(maxRows, { error: `Не больше ${maxRows}` })
  }));
}