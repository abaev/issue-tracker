import { create } from '#server/features/users/service.ts';
import { userAuthInputSchema } from '#shared/schemas/user.schema.ts';

// Регистрация пользователя
export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const parsedBody = userAuthInputSchema.safeParse(body);
  
  if(parsedBody.error) {
    throw createError(
      serverErrorOptions({
        cause: parsedBody.error,
        data: {
          code: 'BAD_REQUEST',
          details: schemaErrors(parsedBody.error)
        }
      })
    );
  }

  const createResult = await create(parsedBody.data);

  return createResult;
});