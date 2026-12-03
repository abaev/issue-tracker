import { userAuthInputSchema } from '#shared/schemas/user.schema.ts';
import * as repository from '#server/features/users/repository.ts';
import argon2 from 'argon2';
import { createJWT } from '#server/utils/jwt.ts';

export async function create(createUser: UserAuthInput) {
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