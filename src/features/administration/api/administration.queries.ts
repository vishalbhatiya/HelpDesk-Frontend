import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api/client';
import type { Category, Role, User } from '@/types';
const fetchData = async <T,>(path: string) => (await apiClient.get<T>(path)).data;
export const useUsers = () => useQuery({ queryKey: ['users'], queryFn: () => fetchData<User[]>('/users') });
export const useCategories = () => useQuery({ queryKey: ['categories'], queryFn: () => fetchData<Category[]>('/categories') });
export const useRoles = () => useQuery({ queryKey: ['roles'], queryFn: () => fetchData<Role[]>('/roles') });
