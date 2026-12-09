import { create } from '#server/features/issues/service.ts';
import { createIssueInputSchema } from '#shared/schemas/issue.schemas.ts';
import { getAuthenticatedUser } from '#server/features/auth/service.ts';

// Создание задачи
export default defineEventHandler(async (event) => {
  const authenticated = await getAuthenticatedUser(event);
  const body = await readBody(event);

  const parsedCreateIssueInput = createIssueInputSchema.safeParse({ ...body, userId: authenticated.user.id });
  
  if(parsedCreateIssueInput.error) {
    throw createError(
      serverErrorOptions({
        cause: parsedCreateIssueInput.error,
        data: {
          code: 'BAD_REQUEST',
          details: schemaErrors(parsedCreateIssueInput.error)
        }
      })
    );
  }

  const result = await create(parsedCreateIssueInput.data);

  setResponseStatus(event, 201);

  return result;
});
