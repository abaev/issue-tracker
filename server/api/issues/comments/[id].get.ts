import { find } from '~~/server/features/issues/comments/service.ts';
import { commentIdSchema } from '#shared/schemas/comment.schemas.ts';

// Получение комментариев по id
export default defineEventHandler(async (event) => {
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
  
  const findResult = await find({ id: parsed.data });

  if(findResult.comments.length === 0) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'NOT_FOUND',
          details: `Комментарий id = ${parsed.data} не найден`
        }
      })
    );
  }

  return findResult;
});
