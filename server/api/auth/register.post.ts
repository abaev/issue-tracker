import { create } from '#server/features/users/service.ts';
import { userAuthInputSchema } from '#shared/schemas/user.schema.ts';
import type { CookieSerializeOptions } from 'cookie-es';

// Регистрация пользователя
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

  const { user, accessToken, refreshToken } = await create(parsedBody.data);

  setCookie(event, 'access', accessToken, config.auth.cookies.access);
  setCookie(event, 'refresh', refreshToken, config.auth.cookies.refresh);

  return { user };
});