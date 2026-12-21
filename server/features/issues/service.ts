import * as repository from '#server/features/issues/repository.ts';
import { find as findUsers } from '#server/features/users/repository.ts';
import { find as findComments } from '#server/features/issues/comments/service.ts';
import { createIssueInputSchema } from '#shared/schemas/issue.schemas.ts';
import { Issue } from '~~/shared/types/issue';

// Получение задачи
export async function find(...options: Parameters<typeof repository.find>): Promise<{ issues: IssueDetails[], total: number }>  {
  const { issues, total } = await repository.find(...options);
  let issueDetails: IssueDetails[] = [];

  if(issues.length > 0) {
    // Получение пользователей к задачам
    const uniqueUserId = [...new Set(issues.map(issue => issue.userId))];
    const { users } = await findUsers({ id: uniqueUserId});
    const usersById = new Map(users.map(user => [user.id, user]));
    
    // Получение количества комментариев к задачам
    // const { comments } = await findComments({ issueId: issues.map(issue => issue.id), page: 1, rows: 1 });

    issueDetails = issues.map(issue => {
      return {
        ...issue,
        // TODO: Остановился здесь
        // comments: comments.filter(comment => comment.issueId === issue.id),
        user: usersById.get(issue.userId)!
      } satisfies IssueDetails;
    });
  }

  return { issues: issueDetails, total };
}

// Создание задачи
export async function create(...options: Parameters<typeof repository.create>): Promise<{ issue: Issue }> {
  const parsedCreateIssueInput = createIssueInputSchema.safeParse(...options);

  if(parsedCreateIssueInput.error) {
    throw createError(
      serverErrorOptions({
        cause: parsedCreateIssueInput.error,
        data: {
          code: 'INVALID_ARGUMENT',
          details: schemaErrors(parsedCreateIssueInput.error)
        }
      })
    );
  }

  const { issue } = await repository.create(parsedCreateIssueInput.data);

  return { issue };
}

export async function update({ issue, userId }: { issue: UpdateIssueInput, userId: number }): Promise<{ issue: Issue | null }> {
  const oldIssue = (await repository.find({ id: issue.id, userId })).issues[0];

  if(!oldIssue) {
    // У пользователя нет такой задачи
    throw createError(
      serverErrorOptions({
        data: {
          code: 'FORBIDDEN'
        }
      })
    );
  }

  return await repository.update(issue);
}