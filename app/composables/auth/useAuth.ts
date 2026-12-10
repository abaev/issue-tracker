import { userResponseSchema } from '#shared/schemas/user.schema.ts';

export function useAuth() {
  const user = useState<User | null>('auth:user', () => null);

  async function getUser(): Promise<void> {
    try {
      user.value = (await useAppFetch(
        '/api/auth/me',
        { 
          transform: transformUserResponse
        }
      )).data.value ?? null;

    } catch (error) {
      if(import.meta.dev) console.error(error);

      user.value = null;
    } 
  }

  async function register(userAuthInput: UserAuthInput) {
    const response = await $fetch('/api/auth/register', {
      method: 'POST',
      body: userAuthInput
    });

    user.value = transformUserResponse(response);
  }

  async function login(userAuthInput: UserAuthInput) {
    const response = await $fetch('/api/auth/login', {
      method: 'POST',
      body: userAuthInput
    });

    user.value = transformUserResponse(response);
  }

  async function logout() {
    await $fetch('/api/auth/logout', { method: 'POST' });

    user.value = null;
  }

  function setUser(value: User) {
    user.value = value;
  }

  function clearUser() {
    user.value = null;
  }

  function transformUserResponse(data: { user: unknown }): User {
    const parsed = userResponseSchema.safeParse(data.user);

    if (parsed.error) {
      throw createError(
        appErrorOptions({
          cause: parsed.error,
          data: {
            code: 'RESPONSE_DATA_ERROR',
            details: schemaErrors(parsed.error)
          }
        })
      );
    }

    return parsed.data;
  }

  return { user, getUser, login, register, logout, setUser, clearUser };
}