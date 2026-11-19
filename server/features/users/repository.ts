import { users as usersSchema } from '#server/db/schema.ts';
import { inArray, sql  } from 'drizzle-orm';

const config = useRuntimeConfig();

// Получение пользователей
export async function find({ id }: { id: number[] }): Promise<{ users: User[] }> {
  if(id.length === 0 || id.length > config.public.pagination.maxRows) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'INVALID_ARGUMENT',
          details: {
            argument: 'id',
            actualLength: id.length,
            minLength: 1,
            maxLength: config.public.pagination.maxRows
          }
        }
      })
    );
  }

  const uniqueId = [...new Set(id)];

  // Сортировка пользователей как в переданном массиве id
  const orderBy = sql`CASE ${usersSchema.id}
    ${sql.join(uniqueId.map((id, index) => sql`WHEN ${id} THEN ${index}`), sql` `)}
  END`;

  const users = await db.select({
    id: usersSchema.id,
    name: usersSchema.name,
    createdAt: usersSchema.createdAt
  }).from(usersSchema)
    .where(inArray(usersSchema.id, uniqueId))
    .orderBy(orderBy);

  return { users };
}