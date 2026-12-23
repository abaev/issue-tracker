import { comments as commentsTable } from '#server/db/schema.ts';
import { createPaginationSchema } from '#shared/schemas/pagination.schemas.ts';
import { eq, and, inArray, type SQL  } from 'drizzle-orm';

// Получение комментариев.
// Если не передан id - page и rows - обязательны
export async function find(options: { id?: number, issueId?: number[], userId?: number } & (ForbiddenProperties<Pagination> | Pagination)): Promise<{ comments: Comment[], total: number }> {
  const config = useRuntimeConfig();

  let page = 1;
  let rows = config.public.pagination.maxRows;

  if(options.page !== undefined || options.rows !== undefined || options.id === undefined) {
    // Проверка корректности параметров пагинации
    const parsed = createPaginationSchema(config.public.pagination.maxRows).safeParse({
      page: options.page,
      rows: options.rows
    });

    if(parsed.error) {
      throw createError(
        serverErrorOptions({
          cause: parsed.error,
          data: {
            code: 'INVALID_PAGINATION_PARAM',
            details: schemaErrors(parsed.error)
          }
        })
      );
    }

    page = parsed.data.page;
    rows = parsed.data.rows;
  }

  const { id, issueId, userId } = options;
  let conditions: SQL[] = [];

  if(Array.isArray(issueId) && issueId.length > 0) {
    if(issueId.length > config.public.pagination.maxRows) {
      throw createError(
        serverErrorOptions({
          data: {
            code: 'INVALID_ARGUMENT',
            details: {
              argument: 'issueId',
              actualLength: issueId.length,
              minLength: 1,
              maxLength: config.public.pagination.maxRows
            }
          }
        })
      );
    }

    const uniqueIssueId = [...new Set(issueId)];
    conditions.push(inArray(commentsTable.issueId, uniqueIssueId));
  }

  if(id !== undefined) conditions.push(eq(commentsTable.id, id));

  if(userId !== undefined) conditions.push(eq(commentsTable.userId, userId));

  const limit = id !== undefined ? 1 : rows;
  let offset = (page - 1) * rows;

  const total = await db.$count(commentsTable, and(...conditions));
  let comments: Comment[] = [];

  if(total > 0)  {
    comments = await db.select({
      id: commentsTable.id,
      issueId: commentsTable.issueId,
      text: commentsTable.text,
      userId: commentsTable.userId,
      createdAt: commentsTable.createdAt,
      updatedAt: commentsTable.updatedAt
    }).from(commentsTable)
      .where(and(...conditions))
      .orderBy(commentsTable.createdAt)
      .limit(limit)
      .offset(offset);
  }

  return { comments, total };
}

export async function create(options: CreateCommentInput): Promise<{ comment: Comment }> {
  const comment = (await db.insert(commentsTable).values(options).returning())[0]!;

  return { comment };
}

// Удаление комментария - пользователь может удалить только свой комментарий
export async function remove(options: DeleteCommentInput): Promise<{ comment: Comment }> {
  const comment = (await db.delete(commentsTable)
    .where(and(eq(commentsTable.id, options.id), eq(commentsTable.userId, options.userId)))
    .returning())[0] ?? null;

  if(!comment) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'CONFLICT',
        }
      })
    );
  }

  return { comment };
}
