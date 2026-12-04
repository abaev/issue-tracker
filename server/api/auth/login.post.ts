import { find } from '#server/features/users/service.ts';
import { userAuthInputSchema } from '#shared/schemas/user.schema.ts';
import * as userRepository from '#server/features/users/repository.ts';
import argon2 from 'argon2';

// Вход
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const body = await readBody(event);

  const parsedBody = userAuthInputSchema.safeParse(body);
  
  if(parsedBody.error) {
    throw createError(
      serverErrorOptions({
        cause: parsedBody.error,
        data: {
          code: 'BAD_REQUEST',
          details: schemaErrors(parsedBody.error)
        }
      })
    );
  }

  const registered = await find({ name: parsedBody.data.name });

  if(!registered) {
    // Пользователь не найден
    throw createError(
      serverErrorOptions({
        data: {
          code: 'USER_NOT_FOUND'
        }
      })
    );
  }

  if(!(await argon2.verify(registered.userCredentials.passwordHash, parsedBody.data.password))) {
    // Неверный пароль
    throw createError(
      serverErrorOptions({
        data: {
          code: 'USER_NOT_FOUND'
        }
      })
    );
  }

  // Успешный вход
  // Создание токенов
  const { accessToken } = await createJWT({ userId: registered.user.id, tokenUse: 'access' });
  const { refreshToken, refreshTokenHash } = await createJWT({ userId: registered.user.id, tokenUse: 'refresh' });

  // Сохранение хэша refresh-токена
  await userRepository.updateUserCredentials({ id: registered.userCredentials.id, refreshTokenHash });

  setCookie(event, 'access', accessToken, config.auth.cookies.access);
  setCookie(event, 'refresh', refreshToken, config.auth.cookies.refresh);

  return { user: registered.user };
});