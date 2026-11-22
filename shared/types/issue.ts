export const ISSUE_STATUSES = [
  'open',
  'in_progress',
  'closed'
] as const;

export type IssueStatus = typeof ISSUE_STATUSES[number];

export interface Issue {
  id: number,
  title: string,
  description: string,
  status: IssueStatus,
  userId: number,
  createdAt: Date,
  updatedAt: Date | null
};

export type FindIssueInput = Partial<Pick<Issue, 'id' | 'status'>> & { search?: string, userId?: number };

export interface IssueDetails extends Issue {
  user: User
}
