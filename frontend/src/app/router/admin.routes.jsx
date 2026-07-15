/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react';
import { ROUTES } from '../../shared/constants/routes';
import { AppPageLoader } from '../../shared/components';
import AdminLayout from '../../layouts/AdminLayout';
import { ProtectedRoute, RoleGuard } from './guards';

// Lazy load pages
const AdminDashboard = React.lazy(() => import('../../features/admin-dashboard/pages/AdminDashboardPage.jsx'));
const UsersPage = React.lazy(() => import('../../features/user-management/pages/UsersPage.jsx'));
const OrganizersPage = React.lazy(() => import('../../features/organizer-management/pages/OrganizersPage.jsx'));

export const adminRoutes = [
  {
    path: ROUTES.ADMIN.DASHBOARD,
    element: (
      <ProtectedRoute>
        <RoleGuard allowedRoles={['ADMIN']}>
          <AdminLayout />
        </RoleGuard>
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <AdminDashboard />
          </Suspense>
        ),
        title: 'Admin Dashboard',
        requiresAuth: true,
        allowedRoles: ['ADMIN']
      },
      {
        path: 'users',
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <UsersPage />
          </Suspense>
        ),
        title: 'User Management',
        requiresAuth: true,
        allowedRoles: ['ADMIN']
      },
      {
        path: 'organizers',
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <OrganizersPage />
          </Suspense>
        ),
        title: 'Organizer Management',
        requiresAuth: true,
        allowedRoles: ['ADMIN']
      },
    ],
  },
];
