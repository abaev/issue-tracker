import { create } from '#server/features/issues/comments/service.ts';
import { createCommentInputSchema } from '#shared/schemas/comment.schemas.ts';
import { getAuthenticatedUserId } from '#server/features/auth/service.ts';

// Создание комментария
export default defineEventHandler(async (event) => {
  const userId = await getAuthenticatedUserId(event);
  const body = await readBody(event);

  const parsedCreateCommentInput = createCommentInputSchema.safeParse({ ...body, userId });
  
  if(parsedCreateCommentInput.error) {
    throw createError(
      serverErrorOptions({
        cause: parsedCreateCommentInput.error,
        data: {
          code: 'BAD_REQUEST',
          details: schemaErrors(parsedCreateCommentInput.error)
        }
      })
    );
  }

  const result = await create(parsedCreateCommentInput.data);

  setResponseStatus(event, 201);

  return result;
});
