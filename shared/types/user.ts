export interface User {
  id: number,
  name: string,
  createdAt: Date
}

export interface UserAuthInput {
  name: string,
  password: string
}

export interface UserAuthTokens {
  accessToken: string,
  refreshToken: string
}
