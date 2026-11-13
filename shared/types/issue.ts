export const ISSUE_STATUSES = [
  'open',
  'in_progress',
  'closed'
] as const;

export type IssueStatus = typeof ISSUE_STATUSES[number];

export interface Issue {
  id: number;
  title: string;
  description: string;
  status: IssueStatus;
  createdAt: string;
  updatedAt: string;
}