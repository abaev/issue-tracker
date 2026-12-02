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
  isActive: boolean,
  createdAt: Date
}