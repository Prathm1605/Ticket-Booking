/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react';
import { ROUTES } from '../../shared/constants/routes';
import { AppPageLoader } from '../../shared/components';
import CustomerLayout from '../../layouts/CustomerLayout';
import { ProtectedRoute, RoleGuard } from './guards';

// Lazy load pages
const CustomerDashboard = React.lazy(() => Promise.resolve({ default: () => <div>Customer Dashboard Placeholder</div> }));

const MyTicketsPage = React.lazy(() => import('../../features/tickets/pages/MyTicketsPage'));
const TicketDetailsPage = React.lazy(() => import('../../features/tickets/pages/TicketDetailsPage'));

export const customerRoutes = [
  {
    path: ROUTES.CUSTOMER.DASHBOARD,
    element: (
      <ProtectedRoute>
        <RoleGuard allowedRoles={['CUSTOMER']}>
          <CustomerLayout />
        </RoleGuard>
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <CustomerDashboard />
          </Suspense>
        ),
        title: 'Customer Dashboard',
        requiresAuth: true,
        allowedRoles: ['CUSTOMER']
      },
      {
        path: 'tickets',
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <MyTicketsPage />
          </Suspense>
        ),
        title: 'My Tickets',
        requiresAuth: true
      },
      {
        path: 'tickets/:id',
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <TicketDetailsPage />
          </Suspense>
        ),
        title: 'Ticket Details',
        requiresAuth: true
      }
    ],
  },
];
