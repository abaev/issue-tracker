import { getAuthenticatedUser } from '#server/features/auth/service.ts';
import { updateUserCredentials } from '#server/features/users/service.ts';

// Выход
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  
  const authenticated = await getAuthenticatedUser(event);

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

  JWTRefreshStorage.delete(refresh);

  await updateUserCredentials({ id: authenticated.userCredentials.id, refreshTokenHash: null });

  deleteCookie(event, 'access', config.auth.cookies.access);
  deleteCookie(event, 'refresh', config.auth.cookies.refresh);

  return setResponseStatus(event, 204);
});