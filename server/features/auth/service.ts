import { find } from '#server/features/users/service.ts';
import type { H3Event } from 'h3';
import type { UserCredentials } from '#server/features/users/types.ts';
import { updateUserCredentials } from '#server/features/users/service.ts';
import { timingSafeEqual, createHash } from 'node:crypto';

// Проверяет JWT и возвращает payload access токена
// Обновляет токены при необходимости
export async function getAccessPayload(event: H3Event): Promise<AppJWTPayload> {
  const access = getCookie(event, 'access');

  if(!access) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'UNAUTHORIZED'
        }
      })
    );
  }

  const accessPayload = await verifyJWT(access, { tokenUse: 'access' });

  if(!accessPayload) {
    // Токен не верифицирован
    throw createError(
      serverErrorOptions({
        data: {
          code: 'UNAUTHORIZED'
        }
      })
    );
  }

  return accessPayload;
}

// Возвращает userId, при необходимости обновляет токены
export async function getAuthenticatedUserId(event: H3Event): Promise<number> {
  let accessPayload: AppJWTPayload | null = null;

  try {
    accessPayload = await getAccessPayload(event);
  
  } catch (error) {
    if(hasErrorCode(error, 'UNAUTHORIZED')) {
      // Refresh JWT
      const { accessToken } = (await refreshTokens(event));

      accessPayload = await verifyJWT(accessToken, { tokenUse: 'access' });

      if(!accessPayload) {
        // Практически невозможная ситуция, но пусть будет для строгости
        throw createError(
          serverErrorOptions({
            data: {
              code: 'UNAUTHORIZED'
            }
          })
        );
      }
    
    } else throw error;
  }

  return accessPayload.sub;
}

export async function getAuthenticatedUser(event: H3Event): Promise<{ user: User, userCredentials: UserCredentials }> {
  const userId = await getAuthenticatedUserId(event);

  const authenticated = await find({ id: [userId] });

  if(!authenticated) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'USER_NOT_FOUND'
        }
      })
    );
  }

  return authenticated;
}

async function refreshTokens(event: H3Event): Promise<{ accessToken: string }> {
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

  return { accessToken };
}

// Проверяет токены, создаёт новые, сохраняет в БД
async function verifyGenerateTokens(refresh: string): Promise<{ accessToken: string, refreshToken: string, refreshTokenHash: string }> {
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

  return { accessToken, refreshToken, refreshTokenHash };
}