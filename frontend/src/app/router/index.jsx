/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '../../shared/constants/routes';

// Layouts
import ErrorLayout from '../../layouts/ErrorLayout';

// Module Routes
import { publicRoutes } from './public.routes';
import { customerRoutes } from './customer.routes';
import { organizerRoutes } from './organizer.routes';
import { adminRoutes } from './admin.routes';
import { checkoutRoutes } from './checkout.routes';

// Loaders
import { AppPageLoader } from '../../shared/components';
import { AppRoot } from './AppRoot';

// Error Pages
const NotFound = React.lazy(() => import('../../pages/errors/NotFound'));
const Unauthorized = React.lazy(() => import('../../pages/errors/Unauthorized'));
const ServerError = React.lazy(() => import('../../pages/errors/ServerError'));
const Maintenance = React.lazy(() => import('../../pages/errors/Maintenance'));
const Offline = React.lazy(() => import('../../pages/errors/Offline'));

export const router = createBrowserRouter([
  {
    element: <AppRoot />,
    children: [
      // Core application routes mapped from modules
      ...publicRoutes,
      ...customerRoutes,
      ...checkoutRoutes,
      ...organizerRoutes,
      ...adminRoutes,

  // Global Error & Fallback Routes
  {
    element: <ErrorLayout />,
    children: [
      {
        path: ROUTES.UNAUTHORIZED,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <Unauthorized />
          </Suspense>
        ),
        title: 'Unauthorized',
      },
      {
        path: ROUTES.SERVER_ERROR,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <ServerError />
          </Suspense>
        ),
        title: 'Server Error',
      },
      {
        path: ROUTES.MAINTENANCE,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <Maintenance />
          </Suspense>
        ),
        title: 'Maintenance',
      },
      {
        path: ROUTES.OFFLINE,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <Offline />
          </Suspense>
        ),
        title: 'Offline',
      },
      // Catch-all 404 route MUST be last
      {
        path: '*',
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <NotFound />
          </Suspense>
        ),
        title: 'Not Found',
      },
    ],
  },
    ],
  }
]);
