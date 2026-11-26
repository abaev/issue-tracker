import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const issues = sqliteTable('issues', {
  id: integer().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  description: text().notNull(),
  status: text({ enum: ['open', 'in_progress', 'closed'] }).notNull().default('open'),
  userId: integer().notNull().references(() => users.id),
  createdAt: integer({ mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
  updatedAt: integer({ mode: 'timestamp_ms' })
});

export const users = sqliteTable('users', {
  id: integer().primaryKey({ autoIncrement: true }),
  // TODO: Сделать уникальным
  name: text().notNull(),
  createdAt: integer({ mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`)
});