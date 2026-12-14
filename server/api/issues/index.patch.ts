import { update } from '#server/features/issues/service.ts';
import { updateIssueInputSchema } from '#shared/schemas/issue.schemas.ts';
import { getAuthenticatedUserId } from '#server/features/auth/service.ts';

// Изменение задачи
export default defineEventHandler(async (event) => {
  const userId = await getAuthenticatedUserId(event);
  const body = await readBody(event);

  const parsedUpdateIssueInput = updateIssueInputSchema.safeParse({ ...body });
  
  if(parsedUpdateIssueInput.error) {
    throw createError(
      serverErrorOptions({
        cause: parsedUpdateIssueInput.error,
        data: {
          code: 'BAD_REQUEST',
          details: schemaErrors(parsedUpdateIssueInput.error)
        }
      })
    );
  }

  const result = await update({ issue: parsedUpdateIssueInput.data, userId });

  setResponseStatus(event, 200);

  return result;
});
