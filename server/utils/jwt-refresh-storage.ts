
import type { CreateTokensResult } from '#server/features/auth/service.ts';

interface JWTRefreshResult {
  pendingRefresh: Promise<CreateTokensResult> | null,
  abortController: AbortController, /* для прерывания pendingRefresh */
  accessToken?: string,
  refreshToken?: string,
  timestamp?: number
}

// Хранилище для выполняющегося обмена JWT, или его результатов.
// createdAt для ограничения срока использования резльтатов
// Ограничение - работает, только если один экземпляр Nitro
const storage = new Map<string, JWTRefreshResult>();

export const JWTRefreshStorage = {
  get(key: string): JWTRefreshResult | undefined {
    const config = useRuntimeConfig();

    const value = storage.get(key);

    if(value && value.timestamp
      && (Date.now() - value.timestamp > config.auth.refreshTokenGracePeriod)
      && !value.pendingRefresh) {
      // Grace period refresh токена закончился
      storage.delete(key);

      return undefined;
    }
      
    return value;
  },

  set(key: string, value: Omit<JWTRefreshResult, 'timestamp'>) {
    storage.set(key, {
      pendingRefresh: value.pendingRefresh,
      abortController: value.abortController,
      accessToken: value.accessToken,
      refreshToken: value.refreshToken,
      timestamp: Date.now()
    });
  },

  delete(key: string) {
    const value = storage.get(key);

    if(value && value.pendingRefresh) {
      value.abortController.abort(
        createError(serverErrorOptions({
          data: {
            code: 'ABORTED'
          }
        }))
      );
    }

    storage.delete(key);
  }
}
