import { find } from '#server/features/issues/service.ts';
import { issueIdSchema } from '#shared/schemas/issue.schemas.ts';

export default defineEventHandler(async (event) => {
  const parsed = issueIdSchema.safeParse(Number(getRouterParam(event, 'id')));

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

  return findResult;
});