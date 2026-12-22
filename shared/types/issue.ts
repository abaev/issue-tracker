export const ISSUE_STATUSES_NAMES = [
  'open',
  'in_progress',
  'closed'
] as const;

export type IssueStatus = typeof ISSUE_STATUSES_NAMES[number];

export const ISSUE_STATUSES = [
  { name: 'open', text: 'Открыта' },
  { name: 'in_progress', text: 'В работе' },
  { name: 'closed', text: 'Закрыта' }
] satisfies { name: IssueStatus, text: string }[];

export interface Issue {
  id: number,
  title: string,
  description?: string,
  status: IssueStatus,
  userId: number,
  createdAt: Date,
  updatedAt: Date | null
};

export interface IssueWithComments extends Issue {
  comments: {
    total: number
  }
}

export interface IssueDetails extends IssueWithComments {
  user: User
}

export type CreateIssueInputForm = Pick<Issue, 'title' | 'description'>;

export type CreateIssueInput = Pick<Issue, 'title' | 'description' | 'userId'>;

export type FindIssueInput = Partial<Pick<Issue, 'id' | 'status'>> & { search?: string, userId?: number };

export type FindIssueFilter = Partial<Pick<Issue, 'status'>> & { search?: string };

export type UpdateIssueInputForm = Partial<Pick<Issue, 'title' | 'description' | 'status'>>;

export type UpdateIssueInput = Pick<Issue, 'id'> & UpdateIssueInputForm;