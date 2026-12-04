export interface CreateUser {
  name: string,
  passwordHash: string,
  refreshTokenHash?: string | null
}

export interface UserCredentials {
  id: number,
  userId: number,
  passwordHash: string,
  refreshTokenHash?: string | null, 
  createdAt: Date,
  updatedAt: Date | null
}