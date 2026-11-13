import { z } from 'zod';

export const issueIdSchema = z.toZod<number>()(
  z.int('Должно быть целым числом').positive('Должно быть положительным числом')
);