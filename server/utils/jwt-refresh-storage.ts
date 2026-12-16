interface JWTRefreshResult {
  pendingRefresh: Promise<{ accessToken: string }> | null
  accessToken?: string,
  refreshToken?: string,
  refreshTokenHash?: string,
  timestamp?: number
}

// Хранилище для выполняющегося обмена JWT, или его результатов.
// createdAt для ограничения срока использования резльтатов
export const storage = new Map<string, JWTRefreshResult>();

export const JWTrefreshStorage = {
  get(key: string) {
    const config = useRuntimeConfig();

    const value = storage.get(key);

    if(value && value.timestamp && (Date.now() - value.timestamp > config.auth.refreshTokenGracePeriod)) {
      // Grace period refresh токена закончился
      storage.delete(key);
      
      return undefined;
    }
      
    return value;
  }
}
