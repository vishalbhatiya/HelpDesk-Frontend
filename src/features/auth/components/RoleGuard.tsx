import { Result } from 'antd';
import type { PropsWithChildren } from 'react';
import type { UserRole } from '@/types';
import { useAuthStore } from '@/stores/auth.store';
export function RoleGuard({ roles, children }: PropsWithChildren<{ roles: UserRole[] }>) { const role = useAuthStore((s) => s.user?.role); return role && roles.includes(role) ? children : <Result status="403" title="403" subTitle="You don't have permission to view this module." />; }
