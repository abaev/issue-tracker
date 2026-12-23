export interface Comment {
  id: number,
  issueId: number,
  text: string,
  userId: number,
  createdAt: Date,
  updatedAt: Date | null
};

export interface CommentDetails extends Comment {
  user: User
}

export type CreateCommentInputForm = Pick<Comment, 'text'>;

export type CreateCommentInput = Pick<Comment, 'text' | 'issueId' | 'userId'>;

export type FindCommentInput = Partial<Pick<Comment, 'id' | 'issueId'>>;

export type DeleteCommentInput = Pick<Comment, 'id' | 'userId'>;