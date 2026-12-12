import { issues as issuesSchema } from '#server/db/schema.ts';
import { createPaginationSchema } from '#shared/schemas/pagination.schemas.ts';
import { eq, like, and, desc, type SQL  } from 'drizzle-orm';

// Получение задач.
// Если не передан id - page и rows - обязательны
export async function find(options: FindIssueInput & (ForbiddenProperties<Pagination> | Pagination)): Promise<{ issues: Issue[], total: number }> {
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

  if(id !== undefined) conditions.push(eq(issuesSchema.id, id));

  if(userId !== undefined) conditions.push(eq(issuesSchema.userId, userId));

  if(status !== undefined) conditions.push(eq(issuesSchema.status, status));

  // Поиск с учетом регистра:
  // 1. LIKE для кириллицы чувствителен к регистру.
  // 2. Можно было бы использовать LOWER - но он не работае в SQL Lite для кириллицы
  // без дополнительных усложнений типа ICU и пользовательский SQL-функций
  if(search) conditions.push(like(issuesSchema.title, `%${search}%`));

  const limit = id !== undefined ? 1 : rows;
  let offset = (page - 1) * rows;

  const total = await db.$count(issuesSchema, and(...conditions));
  let issues: Issue[] = [];

  if(total > 0)  {
    issues = await db.select({
      id: issuesSchema.id,
      title: issuesSchema.title,
      description: issuesSchema.description,
      status: issuesSchema.status,
      userId: issuesSchema.userId,
      createdAt: issuesSchema.createdAt,
      updatedAt: issuesSchema.updatedAt
    }).from(issuesSchema)
      .where(and(...conditions))
      .orderBy(desc(issuesSchema.createdAt))
      .limit(limit)
      .offset(offset);
  }

  return { issues, total };
}

export async function create(options: CreateIssueInput): Promise<{ issue: Issue }> {
  const issue = (await db.insert(issuesSchema).values(options).returning())[0]!;

  return { issue };
}