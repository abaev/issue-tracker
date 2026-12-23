import { remove } from '~~/server/features/issues/comments/service.ts';
import { commentIdSchema } from '#shared/schemas/comment.schemas.ts';
import { getAuthenticatedUserId } from '#server/features/auth/service.ts';

// Удаление комментария по id - пользователь может удалить только свой комментарий
export default defineEventHandler(async (event) => {
  const userId = await getAuthenticatedUserId(event);
  const parsed = commentIdSchema.safeParse(Number(getRouterParam(event, 'id')));

  if(parsed.error) {
    throw createError(
      serverErrorOptions({
        cause: parsed.error,
        data: {
          code: 'BAD_REQUEST',
          details: schemaErrors(parsed.error)
        }
      })
    );
  }
  
  const { comment } = await remove({ id: parsed.data, userId });

  return { comment };
});
