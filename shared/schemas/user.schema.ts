import { z } from 'zod';
import { dateFromJsonSchema }from '#shared/schemas/common.schemas.ts';

export const userIdSchema = z.toZod<number>()(
  z.int('id пользователя должно быть целым числом').positive('id пользователя должно быть положительным числом')
);

export const userNameSchema = z.toZod<string>()(
  z.string('Должно быть строкой').min(1, 'Имя обязательно').max(50, 'Имя не более 50 символов')
);

export const userSchema = z.toZod<User>()(z.object({
  id: userIdSchema,
  name: userNameSchema,
  createdAt: z.date({ error: 'Должно быть датой' }),
}));

export const userResponseSchema = z.toZod<User>()(userSchema.extend({
  createdAt: dateFromJsonSchema
}));

export const userAuthInputSchema = z.toZod<UserAuthInput>()(z.object({
  name: userNameSchema,
  password: z.string('Должно быть строкой').min(8, 'Пароль - не менее 8 символов').max(128, 'Пароль - не более 128 символов')
}));