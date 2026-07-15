/* eslint-disable react-refresh/only-export-components */
import React, { Suspense, lazy } from 'react';
import { ROUTES } from '../../shared/constants/routes';
import { AppPageLoader } from '../../shared/components';
import PublicLayout from '../../layouts/PublicLayout';
import AuthLayout from '../../layouts/AuthLayout';
import { PublicRoute } from './guards';

// Lazy load pages
// Discovery pages
const LandingPage = lazy(() => import('../../features/event-discovery/pages/LandingPage'));
const EventsPage = lazy(() => import('../../features/event-discovery/pages/EventsPage'));
const EventDetailsPage = lazy(() => import('../../features/event-discovery/pages/EventDetailsPage'));

const ShowSelectionPage = lazy(() => import('../../features/show-discovery/pages/ShowSelectionPage'));
const SeatMapPage = lazy(() => import('../../features/show-discovery/pages/SeatMapPage'));

const RegisterPage = lazy(() => import('../../features/customer/pages/RegisterPage'));
const VerifyEmailPage = lazy(() => import('../../features/customer/pages/VerifyEmailPage'));

// Auth pages
const LoginPage = lazy(() => import('../../features/auth/pages/LoginPage').then(module => ({ default: module.LoginPage })));
const ForgotPasswordPage = lazy(() => import('../../features/auth/pages/ForgotPasswordPage').then(module => ({ default: module.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('../../features/auth/pages/ResetPasswordPage').then(module => ({ default: module.ResetPasswordPage })));

export const publicRoutes = [
  {
    element: <PublicLayout />,
    children: [
      {
        path: ROUTES.HOME,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <LandingPage />
          </Suspense>
        ),
        title: 'Home',
        requiresAuth: false,
      },
      {
        path: ROUTES.EVENTS,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <EventsPage />
          </Suspense>
        ),
        title: 'Events',
        requiresAuth: false,
      },
      {
        path: `${ROUTES.EVENTS}/:id`,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <EventDetailsPage />
          </Suspense>
        ),
        title: 'Event Details',
        requiresAuth: false,
      },
      {
        path: `/events/:eventId/shows`,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <ShowSelectionPage />
          </Suspense>
        ),
        title: 'Select Show',
        requiresAuth: false,
      },
      {
        path: `/shows/:showId/seats`,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <SeatMapPage />
          </Suspense>
        ),
        title: 'Select Seats',
        requiresAuth: false, // In a real app, this might be protected depending on flow
      },
    ],
  },
  {
    element: (
      <PublicRoute>
        <AuthLayout />
      </PublicRoute>
    ),
    children: [
      {
        path: ROUTES.LOGIN,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <LoginPage />
          </Suspense>
        ),
        title: 'Login',
        requiresAuth: false,
      },
      {
        path: ROUTES.REGISTER,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <RegisterPage />
          </Suspense>
        ),
        title: 'Register',
        requiresAuth: false,
      },
      {
        path: ROUTES.VERIFY_EMAIL,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <VerifyEmailPage />
          </Suspense>
        ),
        title: 'Verify Email',
        requiresAuth: false,
      },
      {
        path: ROUTES.FORGOT_PASSWORD,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <ForgotPasswordPage />
          </Suspense>
        ),
        title: 'Forgot Password',
        requiresAuth: false,
      },
      {
        path: ROUTES.RESET_PASSWORD,
        element: (
          <Suspense fallback={<AppPageLoader />}>
            <ResetPasswordPage />
          </Suspense>
        ),
        title: 'Reset Password',
        requiresAuth: false,
      },
    ],
  },
];
