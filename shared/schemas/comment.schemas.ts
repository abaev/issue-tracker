import { z } from 'zod';
import { dateFromJsonSchema }from '#shared/schemas/common.schemas.ts';
import { userResponseSchema } from '#shared/schemas/user.schema.ts';
import type { Comment, CommentDetails, FindCommentInput } from '#shared/types/comment.ts';

export const commentIdSchema = z.toZod<number>()(
  z.int('id комментария должно быть целым числом').positive('id комментария должно быть положительным числом')
);

export const commentTextSchema = z.toZod<string>()(
  z.string('Должно быть строкой').min(1, 'Текст комментария обязателен').max(10000, 'Не более 10 000 символов')
);

export const commentSchema = z.toZod<Comment>()(z.object({
  id: commentIdSchema,
  text: commentTextSchema,
  issueId: z.int('Должно быть целым числом').positive('Должно быть положительным числом'),
  userId: z.int('Должно быть целым числом').positive('Должно быть положительным числом'),
  createdAt: z.date({ error: 'Должно быть датой' }),
  updatedAt: z.date({ error: 'Должно быть датой' }).nullable()
}));

export const findCommentInputSchema = z.toZod<FindCommentInput>()(
  z.object({
    id: commentIdSchema.optional(),
    issueId: z.int('Должно быть целым числом').positive('Должно быть положительным числом').optional()
  })
  .refine(
    data => data.id !== undefined || data.issueId !== undefined,
    { message: 'id комментария или задачи обязательны' }
  )
);

export const commentResponseSchema = z.toZod<Comment>()(commentSchema.extend({
  createdAt: dateFromJsonSchema,
  updatedAt: dateFromJsonSchema.nullable()
}));

export const commentDetailsResponseSchema = z.toZod<CommentDetails>()(commentResponseSchema.extend({
  user: userResponseSchema
}));

export const findCommentResponseSchema = z.object({
  comments: z.array(commentDetailsResponseSchema),
  total: z.number()
});

export const createCommentInputFormSchema = z.toZod<CreateCommentInputForm>()(z.object({
  text: commentTextSchema,
}));

export const createCommentInputSchema = z.toZod<CreateCommentInput>()(createCommentInputFormSchema.extend({
  issueId: z.int('Должно быть целым числом').positive('Должно быть положительным числом'),
  userId: z.int('Должно быть целым числом').positive('Должно быть положительным числом')
}));
