/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react';
import { ROUTES } from '../../shared/constants/routes';
import { AppPageLoader } from '../../shared/components';
import OrganizerLayout from '../../layouts/OrganizerLayout';
import { ProtectedRoute, RoleGuard } from './guards';

// Lazy load pages
const OrganizerDashboard = React.lazy(() => Promise.resolve({ default: () => <div>Organizer Dashboard Placeholder</div> }));

export const organizerRoutes = [
  {
    path: ROUTES.ORGANIZER.DASHBOARD,
    element: (
      <ProtectedRoute>
        <RoleGuard allowedRoles={['ORGANIZER']}>
          <OrganizerLayout />
        </RoleGuard>
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <OrganizerDashboard />
          </Suspense>
        ),
        title: 'Organizer Dashboard',
        requiresAuth: true,
        allowedRoles: ['ORGANIZER']
      },
    ],
  },
];
