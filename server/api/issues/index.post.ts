import { create } from '#server/features/issues/service.ts';
import { createIssueInputSchema } from '#shared/schemas/issue.schemas.ts';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  // TODO: Удалить из парметров userId: 1 когда будет сделан пользователь
  const parsedCreateIssueInput = createIssueInputSchema.safeParse({ ...body, userId: 1 });
  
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

  const issue = await create(parsedCreateIssueInput.data);

  setResponseStatus(event, 201);

  return { issue };
});