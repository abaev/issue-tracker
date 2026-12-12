import { updateUserCredentials } from '#server/features/users/service.ts';
import { find } from '#server/features/users/service.ts';
import { timingSafeEqual, createHash } from 'node:crypto';

// Обновление JWT
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();

  const refresh = getCookie(event, 'refresh');

  if(!refresh) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'UNAUTHORIZED'
        }
      })
    );
  }

  const refreshPayload = await verifyJWT(refresh, { tokenUse: 'refresh' });

  if(!refreshPayload) {
    // Токен не верифицирован
    throw createError(
      serverErrorOptions({
        data: {
          code: 'UNAUTHORIZED'
        }
      })
    );
  }

  const authenticated = await find({ id: [refreshPayload.sub] });

  if(!authenticated || !authenticated.userCredentials.refreshTokenHash) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'USER_NOT_FOUND'
        }
      })
    );
  }

  const refreshTokenHashRequest = createHash('sha256').update(refresh).digest();;
  const storedHash = Buffer.from(authenticated.userCredentials.refreshTokenHash, 'hex');

  const isValid = refreshTokenHashRequest.length === storedHash.length && timingSafeEqual(refreshTokenHashRequest, storedHash);

  if(!isValid) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'UNAUTHORIZED'
        }
      })
    );
  }

  // Создание токенов
  const { accessToken } = await createJWT({ userId: authenticated.user.id, tokenUse: 'access' });
  const { refreshToken, refreshTokenHash } = await createJWT({ userId: authenticated.user.id, tokenUse: 'refresh' });

  // Сохранение хэша refresh-токена
  await updateUserCredentials({ id: authenticated.userCredentials.id, refreshTokenHash });

  setCookie(event, 'access', accessToken, config.auth.cookies.access);
  setCookie(event, 'refresh', refreshToken, config.auth.cookies.refresh);

  return setResponseStatus(event, 204);
});