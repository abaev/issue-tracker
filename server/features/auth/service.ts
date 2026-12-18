import { find } from '#server/features/users/service.ts';
import type { H3Event } from 'h3';
import type { UserCredentials } from '#server/features/users/types.ts';
import { CASUpdateUserRefreshToken } from '#server/features/users/service.ts';
import { timingSafeEqual, createHash } from 'node:crypto';
import { runWithAbortCheck } from '#shared/utils/runWithAbortCheck.ts';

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

  let accessToken = '';
  let refreshToken = '';

  const previousRefresh = JWTRefreshStorage.get(refresh);

  if(previousRefresh) {
    if(previousRefresh.pendingRefresh) {
      // Обмен токена происходит сейчас, присоединимся к этому обмену
      const result = await previousRefresh.pendingRefresh;

      if(result.error) {
        if(hasErrorCode(result.error, 'ABORTED')) {
          throw createError(serverErrorOptions({
            cause: result.error,
            data: {
              code: 'UNAUTHORIZED'
            }
          }));
        }

        throw result.error;
      }
      
      accessToken = result.accessToken;
      refreshToken = result.refreshToken;
    
    } else {
      // Доступны новые токены из последнего обмена - используем их
      accessToken = previousRefresh.accessToken!;
      refreshToken = previousRefresh.refreshToken!;
    }
  
  } else {
    // Проверка и создание токенов, сохранение промиса, abortController и временное сохранение
    // его результатов (новых токенов) в хранилище для использвония последющими запросами
    const abortController = new AbortController();
    const pendingRefresh = verifyCreateTokens({ refresh, signal: abortController.signal });
    JWTRefreshStorage.set(refresh, {
      pendingRefresh,
      abortController
    });

    const result = await pendingRefresh;
    
    if(result.error) {
      JWTRefreshStorage.delete(refresh);

      if(hasErrorCode(result.error, 'ABORTED')) {
        throw createError(serverErrorOptions({
          cause: result.error,
          data: {
            code: 'UNAUTHORIZED'
          }
        }));
      }

      throw result.error;
    }

    JWTRefreshStorage.set(refresh, {
      pendingRefresh: null,
      abortController,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken
    })
      
    accessToken = result.accessToken;
    refreshToken = result.refreshToken;
  }

  setCookie(event, 'access', accessToken, config.auth.cookies.access);
  setCookie(event, 'refresh', refreshToken, config.auth.cookies.refresh);

  return { accessToken };
}

// Проверяет токены, создаёт новые, сохраняет в БД, может быть прервана, тогда выкинет ошибку ABORTED
async function verifyCreateTokens({ refresh, signal }: { refresh: string, signal?: AbortSignal }): Promise<CreateTokensResult> {
  try {
    const refreshPayload = await runWithAbortCheck(
      () => verifyJWT(refresh, { tokenUse: 'refresh' }),
      signal
    );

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

    const authenticated = await runWithAbortCheck(
      () => find({ id: [refreshPayload.sub] }),
      signal
    );

    if(!authenticated || !authenticated.userCredentials.refreshTokenHash) {
      throw createError(
        serverErrorOptions({
          data: {
            code: 'USER_NOT_FOUND'
          }
        })
      );
    }

    const refreshTokenHashRequest = createHash('sha256').update(refresh).digest();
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
    const { accessToken } = await runWithAbortCheck(
      () => createJWT({ userId: authenticated.user.id, tokenUse: 'access' }),
      signal
    );
    
    const { refreshToken, refreshTokenHash } = await runWithAbortCheck(
      () => createJWT({ userId: authenticated.user.id, tokenUse: 'refresh' }),
      signal
    );

    // Сохранение хэша refresh-токена
    const oldRefreshTokenHash = authenticated.userCredentials.refreshTokenHash;

    await runWithAbortCheck(
      () => CASUpdateUserRefreshToken({
          id: authenticated.userCredentials.id,
          refreshTokenHash,
          oldRefreshTokenHash
        }),
      signal
    );

    return { accessToken, refreshToken };

  } catch (error) {
    if(!(error instanceof Error)) {
      const e = createError(
        serverErrorOptions({
          cause: error,
          data: {
            code: 'UNKNOWN'
          }
        })
      );

      return { error: e };
    }

    return { error };
  }
}

export type CreateTokensResult = 
  | { accessToken: string, refreshToken: string, error?: never }
  | { accessToken?: never, refreshToken?: never, error: Error };
