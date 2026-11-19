import * as repository from '#server/features/issues/repository.ts';
import { find as findUsers } from '#server/features/users/repository.ts';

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