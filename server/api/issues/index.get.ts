import { find } from '#server/features/issues/service.ts';
import { findIssueInputSchema } from '#shared/schemas/issue.schemas.ts';
import { createPaginationSchema } from '#shared/schemas/pagination.schemas.ts';

// Обязательные query-параметры:
// page
// rows
//
// Необязательные query-параметры:
// status
// search
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const query = getQuery(event);

  query.page = Number(query.page);
  query.rows = Number(query.rows);

  if(query.userId) query.userId = Number(query.userId);
  
  const parsedIssueInput = findIssueInputSchema.safeParse(query);

  if(parsedIssueInput.error) {
    throw createError(
      serverErrorOptions({
        cause: parsedIssueInput.error,
        data: {
          code: 'BAD_REQUEST',
          details: schemaErrors(parsedIssueInput.error)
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
  
  const findResult = await find({ ...parsedIssueInput.data, ...parsedPagination.data });

  return findResult;
});
