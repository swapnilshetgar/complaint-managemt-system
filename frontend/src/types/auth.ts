export type RoleName = 
  | 'ROLE_STUDENT'
  | 'ROLE_PARENT'
  | 'ROLE_TEACHER'
  | 'ROLE_DEPARTMENT_STAFF'
  | 'ROLE_ADMIN'
  | 'ROLE_PRINCIPAL';

export interface User {
  id: string;
  email: string;
  fullName: string;
  phoneNumber?: string;
  role: RoleName;
  departmentId?: number;
  departmentName?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresInMs: number;
  user: User;
}

export interface RegisterPayload {
  email: string;
  password: string;
  fullName: string;
  phoneNumber?: string;
  role?: RoleName;
  departmentId?: number;
}

export interface LoginPayload {
  email: string;
  password: string;
}
