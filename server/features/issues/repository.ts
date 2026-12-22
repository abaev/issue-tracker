import { issues as issuesTable, comments as commentsTable } from '#server/db/schema.ts';
import { createPaginationSchema } from '#shared/schemas/pagination.schemas.ts';
import { eq, like, and, desc, sql, type SQL  } from 'drizzle-orm';

// Получение задач.
// Если не передан id - page и rows - обязательны
export async function find(options: FindIssueInput & (ForbiddenProperties<Pagination> | Pagination)): Promise<{ issues: IssueWithComments[], total: number }> {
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

  const { id, userId, status, search } = options;
  let conditions: SQL[] = [];

  if(id !== undefined) conditions.push(eq(issuesTable.id, id));

  if(userId !== undefined) conditions.push(eq(issuesTable.userId, userId));

  if(status !== undefined) conditions.push(eq(issuesTable.status, status));

  // Поиск с учетом регистра:
  // 1. LIKE для кириллицы чувствителен к регистру.
  // 2. Можно было бы использовать LOWER - но он не работае в SQL Lite для кириллицы
  // без дополнительных усложнений типа ICU и пользовательский SQL-функций
  if(search) conditions.push(like(issuesTable.title, `%${search}%`));

  const limit = id !== undefined ? 1 : rows;
  let offset = (page - 1) * rows;

  const total = await db.$count(issuesTable, and(...conditions));
  let issues: IssueWithComments[] = [];

  if(total > 0)  {
    issues = await db.select({
      id: issuesTable.id,
      title: issuesTable.title,
      description: issuesTable.description,
      status: issuesTable.status,
      userId: issuesTable.userId,
      createdAt: issuesTable.createdAt,
      updatedAt: issuesTable.updatedAt,
      comments: {
        total: db.$count(commentsTable, eq(commentsTable.issueId, issuesTable.id))
      },
    }).from(issuesTable)
      .where(and(...conditions))
      .orderBy(desc(issuesTable.createdAt))
      .limit(limit)
      .offset(offset);
  }

  return { issues, total };
}

export async function create(options: CreateIssueInput): Promise<{ issue: Issue }> {
  const issue = (await db.insert(issuesTable).values(options).returning())[0]!;

  return { issue };
}

export async function update(options: UpdateIssueInput): Promise<{ issue: Issue | null }> {
  if(options.title === undefined && options.description === undefined && options.status === undefined) return { issue: null };

  const issue = (await db.update(issuesTable)
    .set({
      title: options.title,
      description: options.description,
      status: options.status,
      updatedAt: sql`(unixepoch() * 1000)`
    })
    .where(eq(issuesTable.id, options.id)).returning())[0] ?? null;

  return { issue };
}