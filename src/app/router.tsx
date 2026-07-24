import { Navigate, createBrowserRouter } from 'react-router-dom';
import { lazy, Suspense, type ReactNode } from 'react';
import { AppLayout } from './AppLayout';
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute';
import { RoleGuard } from '@/features/auth/components/RoleGuard';
import { NotFoundPage } from '@/shared/pages/NotFoundPage';
import { LoadingState } from '@/shared/components/LoadingState';

const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage').then((module) => ({ default: module.LoginPage })));
const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage').then((module) => ({ default: module.RegisterPage })));
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage').then((module) => ({ default: module.DashboardPage })));
const TicketsPage = lazy(() => import('@/features/tickets/pages/TicketsPage').then((module) => ({ default: module.TicketsPage })));
const CreateTicketPage = lazy(() => import('@/features/tickets/pages/CreateTicketPage').then((module) => ({ default: module.CreateTicketPage })));
const TicketDetailPage = lazy(() => import('@/features/tickets/pages/TicketDetailPage').then((module) => ({ default: module.TicketDetailPage })));
const UsersPage = lazy(() => import('@/features/administration/pages/UsersPage').then((module) => ({ default: module.UsersPage })));
const RolesPage = lazy(() => import('@/features/administration/pages/RolesPage').then((module) => ({ default: module.RolesPage })));
const CategoriesPage = lazy(() => import('@/features/administration/pages/CategoriesPage').then((module) => ({ default: module.CategoriesPage })));
const ProfilePage = lazy(() => import('@/features/profile/pages/ProfilePage').then((module) => ({ default: module.ProfilePage })));
const load = (page: ReactNode) => <Suspense fallback={<LoadingState />}>{page}</Suspense>;

export const router = createBrowserRouter([{ path: '/login', element: load(<LoginPage />) }, { path: '/register', element: load(<RegisterPage />) }, { element: <ProtectedRoute />, children: [{ element: <AppLayout />, children: [{ index: true, element: <Navigate to="/dashboard" replace /> }, { path: '/dashboard', element: load(<DashboardPage />) }, { path: '/tickets', element: load(<TicketsPage />) }, { path: '/tickets/new', element: load(<CreateTicketPage />) }, { path: '/tickets/:id', element: load(<TicketDetailPage />) }, { path: '/profile', element: load(<ProfilePage />) }, { path: '/admin/users', element: <RoleGuard roles={['Super Admin']}>{load(<UsersPage />)}</RoleGuard> }, { path: '/admin/roles', element: <RoleGuard roles={['Super Admin']}>{load(<RolesPage />)}</RoleGuard> }, { path: '/admin/categories', element: <RoleGuard roles={['Super Admin']}>{load(<CategoriesPage />)}</RoleGuard> }] }] }, { path: '*', element: <NotFoundPage /> }]);
