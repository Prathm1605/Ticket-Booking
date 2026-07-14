/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react';
import { ROUTES } from '../../shared/constants/routes';
import { AppPageLoader } from '../../shared/components';
import AdminLayout from '../../layouts/AdminLayout';
import { ProtectedRoute, RoleGuard } from './guards';

// Lazy load pages
const AdminDashboard = React.lazy(() => Promise.resolve({ default: () => <div>Admin Dashboard Placeholder</div> }));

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
    ],
  },
];
