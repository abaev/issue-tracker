import { z } from 'zod';
import { dateFromJsonSchema }from '#shared/schemas/common.ts';

export const userIdSchema = z.toZod<number>()(
  z.int('id пользователя должно быть целым числом').positive('id пользователя должно быть положительным числом')
);

export const userSchema = z.object({
  id: userIdSchema,
  name: z.string('Должно быть строкой'),
  createdAt: z.date({ error: 'Должно быть датой' }),
});

export const userResponseSchema = userSchema.extend({
  createdAt: dateFromJsonSchema
});