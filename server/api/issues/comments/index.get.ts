import { find } from '~~/server/features/issues/comments/service.ts';
import { findCommentInputSchema } from '#shared/schemas/comment.schemas.ts';
import { createPaginationSchema } from '#shared/schemas/pagination.schemas.ts';

// Получение комментариев
// Обязательные query-параметры:
// id или issueId 
// page
// rows
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const query = getQuery(event);

  query.page = Number(query.page);
  query.rows = Number(query.rows);

  if(query.issueId) query.issueId = Number(query.issueId);
  if(query.id) query.id = Number(query.id);
  
  const parsedFindCommentInput = findCommentInputSchema.safeParse(query);

  if(parsedFindCommentInput.error) {
    throw createError(
      serverErrorOptions({
        cause: parsedFindCommentInput.error,
        data: {
          code: 'BAD_REQUEST',
          details: schemaErrors(parsedFindCommentInput.error)
        }
      })
    );
  }

  const parsedPagination = createPaginationSchema(config.public.pagination.maxRows).safeParse(query);

  if(parsedPagination.error) {
    throw createError(
      serverErrorOptions({
        cause: parsedPagination.error,
        data: {
          code: 'INVALID_PAGINATION_PARAM',
          details: schemaErrors(parsedPagination.error)
        }
      })
    );
  }

  const findParams: { id?: number, issueId?: number[] } = { id: parsedFindCommentInput.data.id };

  if(parsedFindCommentInput.data.issueId) findParams.issueId = [parsedFindCommentInput.data.issueId]
  
  const findResult = await find({ ...findParams, ...parsedPagination.data });

  return findResult;
});
