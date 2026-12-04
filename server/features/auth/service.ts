import { find } from '#server/features/users/service.ts';
import type { H3Event } from 'h3';
import { UserCredentials } from '../users/types';

// Проверяет JWT и возвращает payload accsess токена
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

  const accessPayload = await verifyJWT(access);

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

export async function getAuthenticatedUser(event: H3Event): Promise<{ user: User, userCredentials: UserCredentials }> {
  const accessPayload = await getAccessPayload(event);

  const authenticated = await find({ id: [accessPayload.sub] });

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