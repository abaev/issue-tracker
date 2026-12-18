import { userAuthInputSchema } from '#shared/schemas/user.schema.ts';
import * as repository from '#server/features/users/repository.ts';
import argon2 from 'argon2';
import type { UserCredentials  } from '#server/features/users/types.ts';

// Находит пользователя и его креденшиалсы
export async function find(...options: Parameters<typeof repository.find>): Promise<{ user: User, userCredentials: UserCredentials } | null> {
  const user = (await repository.find(...options)).users[0] ?? null;

  if(user) {
    // Если есть пользователь - есть и креденшиалсы
    const userCredentials = (await repository.findUserCredentials({ userId: user.id })).userCredentials!;

    return { user, userCredentials }
  
  } else {
    return null;
  }
}

export async function create(createUser: UserAuthInput): Promise<{ user: User, accessToken: string, refreshToken: string }> {
  const parsedCreateUser = userAuthInputSchema.safeParse(createUser);

  if(parsedCreateUser.error) {
    throw createError(
      serverErrorOptions({
        cause: parsedCreateUser.error,
        data: {
          code: 'INVALID_ARGUMENT',
          details: schemaErrors(parsedCreateUser.error)
        }
      })
    );
  }

  const existUser = (await repository.find({ name: parsedCreateUser.data.name })).users[0];

  if(existUser) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'CREATE_USER_EXIST',
          details: { name: parsedCreateUser.data.name }
        }
      })
    );
  }

  const passwordHash = await argon2.hash(parsedCreateUser.data.password);
  
  const { user, userCredentials } = await repository.create({ name: parsedCreateUser.data.name, passwordHash });

  // Создание токенов
  const { accessToken } = await createJWT({ userId: user.id, tokenUse: 'access' });
  const { refreshToken, refreshTokenHash } = await createJWT({ userId: user.id, tokenUse: 'refresh' });

  // Сохранение хэша refresh-токена
  await repository.updateUserCredentials({ id: userCredentials.id, refreshTokenHash });

  return { user, accessToken, refreshToken };
}

export async function updateUserCredentials(...options: Parameters<typeof repository.updateUserCredentials>): ReturnType<typeof repository.updateUserCredentials> {
  return await repository.updateUserCredentials(...options);
}

// Обновляет хэш, только если его текущее значение совпадает с ожидаемым
export async function CASUpdateUserRefreshToken(...options: Parameters<typeof repository.CASUpdateUserRefreshToken>): ReturnType<typeof repository.CASUpdateUserRefreshToken> {
  return await repository.CASUpdateUserRefreshToken(...options);
}