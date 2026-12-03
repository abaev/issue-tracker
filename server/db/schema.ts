import { sqliteTable, text, integer, check } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const issues = sqliteTable(
  'issues',
  {
    id: integer().primaryKey({ autoIncrement: true }),
    title: text().notNull(),
    description: text().notNull().default(''),
    status: text({ enum: ['open', 'in_progress', 'closed'] }).notNull().default('open'),
    userId: integer().notNull().references(() => users.id),
    createdAt: integer({ mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
    updatedAt: integer({ mode: 'timestamp_ms' })
  },
  (table) => [
    check('issues_title_length_check', sql`length(${table.title}) BETWEEN 1 AND 120`),
    check('issues_description_length_check', sql`length(${table.description}) <= 10000`)
  ]
);

export const users = sqliteTable(
  'users',
  {
    id: integer().primaryKey({ autoIncrement: true }),
    name: text().unique().notNull(),
    createdAt: integer({ mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`)
  },
  (table) => [
    check('users_name_length_check', sql`length(${table.name}) BETWEEN 1 AND 50`)
  ]
);

export const userCredentials = sqliteTable(
  'userCredentials',
  {
    id: integer().primaryKey({ autoIncrement: true }),
    userId: integer().unique().notNull().references(() => users.id),
    passwordHash: text().notNull(),
    refreshTokenHash: text(),
    isActive: integer({ mode: 'boolean' }).notNull().default(true),
    createdAt: integer({ mode: 'timestamp_ms' }).notNull().default(sql`(unixepoch() * 1000)`),
    updatedAt: integer({ mode: 'timestamp_ms' })
  }
);