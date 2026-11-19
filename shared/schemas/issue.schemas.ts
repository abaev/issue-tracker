import { z } from 'zod';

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

export const findIssueInputSchema = z.toZod<FindIssueInput>()(z.object({
  id: z.int('Должно быть целым числом').positive('Должно быть положительным числом').exactOptional(),
  status: issueStatusSchema.exactOptional(),
  search: z.string('Должно быть строкой').exactOptional(),
  userId: z.int('Должно быть целым числом').positive('Должно быть положительным числом').exactOptional(),
}));