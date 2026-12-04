import { getAuthenticatedUser } from '#server/features/auth/service.ts';

// Проверяет JWT и возвращает пользователя
export default defineEventHandler(async (event) => {
  const authenticated = await getAuthenticatedUser(event);

  return {
    user: authenticated.user
  }
});