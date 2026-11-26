import { z } from 'zod';
import { dateFromJsonSchema }from '#shared/schemas/common.ts';
import { userResponseSchema } from '#shared/schemas/user.schema.ts';
import type { Issue, IssueDetails, CreateIssueInput } from '#shared/types/issue';

export const issueIdSchema = z.toZod<number>()(
  z.int('id задачи должно быть целым числом').positive('id задачи должно быть положительным числом')
);

export const issueStatusSchema = z.toZod<IssueStatus>()(z.union(
  [
    z.literal('open'),
    z.literal('in_progress'),
    z.literal('closed'),
  ],
  { error: 'Недопустимый статус задачи' },
));

export const issueTitleSchema = z.toZod<string>()(
  z.string('Должно быть строкой').min(1, 'Заголовок обязателен')
);

export const issueSchema = z.toZod<Issue>()(z.object({
  id: issueIdSchema,
  title: issueTitleSchema,
  description: z.string('Должно быть строкой'),
  status: issueStatusSchema,
  userId: z.int('Должно быть целым числом').positive('Должно быть положительным числом'),
  createdAt: z.date({ error: 'Должно быть датой' }),
  updatedAt: z.date({ error: 'Должно быть датой' }).nullable()
}));

export const findIssueInputSchema = z.toZod<FindIssueInput>()(z.object({
  id: z.int('Должно быть целым числом').positive('Должно быть положительным числом').exactOptional(),
  status: issueStatusSchema.exactOptional(),
  search: z.string('Должно быть строкой').exactOptional(),
  userId: z.int('Должно быть целым числом').positive('Должно быть положительным числом').exactOptional(),
}));

export const issueResponseSchema = z.toZod<IssueDetails>()(issueSchema.extend({
  createdAt: dateFromJsonSchema,
  updatedAt: dateFromJsonSchema.nullable(),
  user: userResponseSchema
}));

export const findIssueResponseSchema = z.object({
  issues: z.array(issueResponseSchema),
  total: z.number()
});

export const createIssueInputSchema = z.toZod<CreateIssueInput>()(z.object({
  title: issueTitleSchema,
  description: z.string('Должно быть строкой'),
  userId: z.int('Должно быть целым числом').positive('Должно быть положительным числом')
}));