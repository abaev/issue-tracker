import { userAuthInputSchema } from '#shared/schemas/user.schema.ts';
import * as repository from '#server/features/users/repository.ts';
import argon2 from 'argon2';
import { createJWT } from '#server/utils/jwt.ts';
import type { UserCredentials  } from '#server/features/users/types.ts';

// Находит пользователя и его креденшиалсы
export async function find(...options: Parameters<typeof repository.find>): Promise<{ user: User | null, userCredentials: UserCredentials | null }> {
  const user = (await repository.find(...options)).users[0] ?? null;

  if(user) {
    const { userCredentials } = await repository.findUserCredentials({ id: user.id });

    return { user, userCredentials }
  
  } else {
    return { user, userCredentials: null }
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

  const existUser = (await repository.find({ name: createUser.name })).users[0];

  if(existUser) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'CREATE_USER_EXIST',
          details: { name: createUser.name }
        }
      })
    );
  }

  const passwordHash = await argon2.hash(parsedCreateUser.data.password);
  
  const { user, userCredentials } = await repository.create({ name: parsedCreateUser.data.name, passwordHash });

  const { accessToken } = await createJWT({ userId: user.id, tokenUse: 'access' });
  const { refreshToken, refreshTokenHash } = await createJWT({ userId: user.id, tokenUse: 'refresh' });

  await repository.updateUserCredentials({ id: userCredentials.id, refreshTokenHash });

  return { user, accessToken, refreshToken };
}