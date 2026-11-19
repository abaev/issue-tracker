import { z } from 'zod';
const config = useRuntimeConfig();

export const paginationSchema = z.toZod<Pagination>()(z.object({
  page: z.int('Должно быть целым числом').positive('Должно быть положительным числом'),
  rows: z.int('Должно быть целым числом')
    .positive('Должно быть положительным числом')
    .max(config.public.pagination.maxRows, { error: `Не больше ${config.public.pagination.maxRows}` })
}));