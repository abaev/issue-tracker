import { users as usersTable, userCredentials as userCredentialsTable } from '#server/db/schema.ts';
import type { CreateUser, UserCredentials  } from '#server/features/users/types.ts';
import { inArray, sql, and, eq, type SQL } from 'drizzle-orm';
import { type SQLiteColumn } from 'drizzle-orm/sqlite-core';

const config = useRuntimeConfig();

// Получение пользователей
export async function find({ id, name }: { id?: number[], name?: string }): Promise<{ users: User[] }> {
  let conditions: SQL[] = [];
  let orderBy: SQL | SQLiteColumn = usersTable.name;

  if(Array.isArray(id) && id.length > 0) {
    if(id.length > config.public.pagination.maxRows) {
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
    conditions.push(inArray(usersTable.id, uniqueId));
    
    // Сортировка пользователей как в переданном массиве id
    orderBy = sql`CASE ${usersTable.id}
      ${sql.join(uniqueId.map((id, index) => sql`WHEN ${id} THEN ${index}`), sql` `)}
    END`;
  }

  if(typeof name === 'string' && name) conditions.push(eq(usersTable.name, name));

  if(conditions.length === 0) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'INVALID_ARGUMENT',
          details: { id, name }
        }
      })
    );
  }

  const users = await db.select({
    id: usersTable.id,
    name: usersTable.name,
    createdAt: usersTable.createdAt
  }).from(usersTable)
    .where(and(...conditions))
    .orderBy(orderBy)
    .limit(config.public.pagination.maxRows);

  return { users };
}

export async function create(createUser: CreateUser): Promise<{ user: User, userCredentials: UserCredentials }> {
  return await db.transaction(async (tx) => {
    const user = (await tx.insert(usersTable)
      .values({ name: createUser.name })
      .returning())[0]!;

    const userCredentials = (await tx.insert(userCredentialsTable)
      .values({
        userId: user.id,
        passwordHash: createUser.passwordHash,
        refreshTokenHash: createUser.refreshTokenHash
      })
      .returning())[0]!;

    return { user, userCredentials };
  });
}

export async function findUserCredentials(options: { userId: number }): Promise<{ userCredentials: UserCredentials | null }> {
  const userCredentials = (await db.select({
    id: userCredentialsTable.id,
    userId: userCredentialsTable.userId,
    passwordHash: userCredentialsTable.passwordHash,
    refreshTokenHash: userCredentialsTable.refreshTokenHash,
    createdAt: userCredentialsTable.createdAt,
    updatedAt: userCredentialsTable.updatedAt
  }).from(userCredentialsTable)
    .where(eq(userCredentialsTable.userId, options.userId))
    .limit(1))[0] ?? null;

  return { userCredentials };
}

export async function updateUserCredentials(creds: { id: number, refreshTokenHash: string | null }): Promise< { userCredentials: UserCredentials | null }> {
  const userCredentials = (await db.update(userCredentialsTable)
    .set({
      refreshTokenHash: creds.refreshTokenHash,
      updatedAt: sql`(unixepoch() * 1000)`
    })
    .where(eq(userCredentialsTable.id, creds.id)).returning())[0] ?? null;

  return { userCredentials };
}

// Обновляет хэш, только если его текущее значение совпадает с ожидаемым
export async function CASUpdateUserRefreshToken(options: { id: number, refreshTokenHash: string, oldRefreshTokenHash: string  }): Promise< { userCredentials: UserCredentials  }> {
  const userCredentials = (await db.update(userCredentialsTable)
    .set({
      refreshTokenHash: options.refreshTokenHash,
      updatedAt: sql`(unixepoch() * 1000)`
    })
    .where(and(eq(userCredentialsTable.id, options.id), eq(userCredentialsTable.refreshTokenHash, options.oldRefreshTokenHash)))
    .returning())[0] ?? null;

  if(!userCredentials) {
    throw createError(
      serverErrorOptions({
        data: {
          code: 'CONFLICT',
        }
      })
    );
  }

  return { userCredentials };
}