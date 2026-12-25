export interface RegisterRequest {
  email?: string;
  userName?: string;
  password?: string;
}

export interface LoginRequest {
  email?: string;
  password?: string;
}

export interface AuthResponse {
  accessToken?: string;
  expiresAtUtc?: string;
}

export interface RefreshRequest {}

export interface LogoutRequest {}
