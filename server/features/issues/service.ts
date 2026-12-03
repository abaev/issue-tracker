import * as repository from '#server/features/issues/repository.ts';
import { find as findUsers } from '#server/features/users/repository.ts';
import { createIssueInputSchema } from '#shared/schemas/issue.schemas.ts';

// Получение задачи
export async function find(...options: Parameters<typeof repository.find>): Promise<{ issues: IssueDetails[], total: number }>  {
  const { issues, total } = await repository.find(...options);
  let issueDetails: IssueDetails[] = [];

  if(issues.length > 0) {
    // Добавление пользователей к задачам
    const { users } = await findUsers({ id: issues.map(issue => issue.userId)});

    const usersById = new Map(users.map(user => [user.id, user]));

    issueDetails = issues.map(issue => {
      return {
        ...issue,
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