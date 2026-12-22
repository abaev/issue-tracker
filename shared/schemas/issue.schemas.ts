import { z } from 'zod';
import { dateFromJsonSchema }from '#shared/schemas/common.schemas.ts';
import { userResponseSchema } from '#shared/schemas/user.schema.ts';
import type { Issue, IssueDetails, CreateIssueInput, CreateIssueInputForm, FindIssueFilter, UpdateIssueInputForm, UpdateIssueInput, IssueWithComments } from '#shared/types/issue';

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
  z.string('Должно быть строкой').min(1, 'Заголовок обязателен').max(120, 'Заголовок не более 120 символов')
);

export const issueDescriptionSchema = z.toZod<string>()(
  z.string('Должно быть строкой').max(10000, 'Заголовок не более 10 000 символов')
);

export const issueSearchSchema = z.toZod<string>()(
  z.string('Должно быть строкой').max(120, 'Не более 120 символов')
);

export const issueSchema = z.toZod<Issue>()(z.object({
  id: issueIdSchema,
  title: issueTitleSchema,
  description: issueDescriptionSchema.optional(),
  status: issueStatusSchema,
  userId: z.int('Должно быть целым числом').positive('Должно быть положительным числом'),
  createdAt: z.date({ error: 'Должно быть датой' }),
  updatedAt: z.date({ error: 'Должно быть датой' }).nullable()
}));

export const issueWithCommentsSchema = z.toZod<IssueWithComments>()(
  issueSchema.extend({
    comments: z.object({
      total: z.int('Должно быть целым числом').min(0)
    })
  })
);

export const findIssueInputSchema = z.toZod<FindIssueInput>()(z.object({
  id: z.int('Должно быть целым числом').positive('Должно быть положительным числом').optional(),
  status: issueStatusSchema.optional(),
  search: issueSearchSchema.optional(),
  userId: z.int('Должно быть целым числом').positive('Должно быть положительным числом').optional(),
}));

export const findIssueFilterSchema = z.toZod<FindIssueFilter>()(z.object({
  status: issueStatusSchema.optional(),
  search: issueSearchSchema.optional()
}));

export const issueResponseSchema = z.toZod<Issue>()(issueSchema.extend({
  createdAt: dateFromJsonSchema,
  updatedAt: dateFromJsonSchema.nullable()
}));

export const issueWithCommentsResponseSchema = z.toZod<IssueWithComments>()(issueWithCommentsSchema.extend({
  createdAt: dateFromJsonSchema,
  updatedAt: dateFromJsonSchema.nullable()
}));

export const issueDetailsResponseSchema = z.toZod<IssueDetails>()(issueWithCommentsResponseSchema.extend({
  user: userResponseSchema
}));

export const findIssueResponseSchema = z.object({
  issues: z.array(issueDetailsResponseSchema),
  total: z.number()
});

export const createIssueInputFormSchema = z.toZod<CreateIssueInputForm>()(z.object({
  title: issueTitleSchema,
  description: issueDescriptionSchema.optional()
}));

export const createIssueInputSchema = z.toZod<CreateIssueInput>()(createIssueInputFormSchema.extend({
  userId: z.int('Должно быть целым числом').positive('Должно быть положительным числом')
}));

export const updateIssueInputFormSchema = z.toZod<UpdateIssueInputForm>()(z.object({
  title: issueTitleSchema.optional(),
  description: issueDescriptionSchema.optional(),
  status: issueStatusSchema.optional()
}));

export const updateIssueInputSchema = z.toZod<UpdateIssueInput>()(updateIssueInputFormSchema.extend({
  id: issueIdSchema
}));