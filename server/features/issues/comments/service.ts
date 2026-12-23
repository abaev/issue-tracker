import * as repository from '~~/server/features/issues/comments/repository';
import { find as findUsers } from '#server/features/users/repository.ts';
import { createCommentInputSchema } from '#shared/schemas/comment.schemas.ts';

// Получение комментариев
export async function find(...options: Parameters<typeof repository.find>): Promise<{ comments: CommentDetails[], total: number }>  {
  const { comments, total } = await repository.find(...options);
  let commentsDetails: CommentDetails[] = [];

  if(comments.length > 0) {
    // Добавление пользователей к комментариям
    const uniqueUserId = [...new Set(comments.map(comment => comment.userId))];
    const { users } = await findUsers({ id: uniqueUserId});

    const usersById = new Map(users.map(user => [user.id, user]));

    commentsDetails = comments.map(comment => {
      return {
        ...comment,
        user: usersById.get(comment.userId)!
      } satisfies CommentDetails;
    });
  }

  return { comments: commentsDetails, total };
}

// Создание комментария
export async function create(...options: Parameters<typeof repository.create>): Promise<{ comment: Comment }> {
  const parsedCreateCommentInput = createCommentInputSchema.safeParse(...options);

  if(parsedCreateCommentInput.error) {
    throw createError(
      serverErrorOptions({
        cause: parsedCreateCommentInput.error,
        data: {
          code: 'INVALID_ARGUMENT',
          details: schemaErrors(parsedCreateCommentInput.error)
        }
      })
    );
  }

  const { comment } = await repository.create(parsedCreateCommentInput.data);

  return { comment };
}

// Удаление комментария - пользователь может удалить только свой комментарий
export async function remove(options: DeleteCommentInput): Promise<{ comment: Comment }> {
  const { comments } = await repository.find({ id: options.id });

  if(comments.length === 0) {
    // Нет комментария с таким id
    throw createError(
      serverErrorOptions({
        data: {
          code: 'NOT_FOUND',
        }
      })
    );

  } else if(comments[0]?.userId !== options.userId) {
    // Комментарий принадлежит другому пользователю
    throw createError(
      serverErrorOptions({
        data: {
          code: 'FORBIDDEN',
        }
      })
    );
  }

  return repository.remove(options);
}
