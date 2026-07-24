import axios from 'axios';
import { apiClient } from '@/lib/api/client';
import type { User, UserRole } from '@/types';

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  email: string;
  name: string;
  password: string;
}

interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: {
    code?: string;
    message?: string;
  };
}

interface BackendUser {
  id: string;
  email: string;
  name: string;
  role: string;
  department?: string;
  employeeCode?: string;
  status?: 'Active' | 'Inactive';
  phone?: string;
  address?: string;
}

interface LoginData {
  user: BackendUser;
  accessToken: string;
}

const roleMap: Record<string, UserRole> = {
  SUPER_ADMIN: 'Super Admin',
  ADMIN: 'Super Admin',
  SUPPORT_AGENT: 'Support Agent',
  AGENT: 'Support Agent',
  USER: 'Employee',
  EMPLOYEE: 'Employee',
};

function toAppUser(user: BackendUser): User {
  return {
    ...user,
    role: roleMap[user.role] ?? 'Employee',
    department: user.department ?? 'General',
    employeeCode: user.employeeCode ?? user.id.slice(0, 8).toUpperCase(),
    status: user.status ?? 'Active',
  };
}

export async function loginAccount(input: LoginInput) {
  const response = await apiClient.post<ApiEnvelope<LoginData>>('/auth/login', input);
  const loginData = response.data.data;

  if (!response.data.success || !loginData?.accessToken || !loginData.user) {
    throw new Error(response.data.error?.message ?? 'The login response was incomplete.');
  }

  return { token: loginData.accessToken, user: toAppUser(loginData.user) };
}

export async function registerAccount(input: RegisterInput) {
  const response = await apiClient.post<ApiEnvelope<unknown>>('/auth/register', input);
  return response.data;
}

export function getAuthErrorMessage(error: unknown, fallback: string) {
  if (!axios.isAxiosError(error)) return error instanceof Error ? error.message : fallback;

  const payload = error.response?.data as ApiEnvelope<unknown> | undefined;
  return payload?.error?.message ?? fallback;
}
