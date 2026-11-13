import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const issues = sqliteTable('issues', {
  id: integer().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  description: text().notNull(),
  status: text({ enum: ['open', 'in_progress', 'closed'] }).notNull().default('open'),
  userId: integer().notNull().references(() => users.id),
  createdAt: text().notNull().default(sql`(CURRENT_TIMESTAMP)`),
  updatedAt: text()
});

export const users = sqliteTable('users', {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  createdAt: text().notNull().default(sql`(CURRENT_TIMESTAMP)`)
});