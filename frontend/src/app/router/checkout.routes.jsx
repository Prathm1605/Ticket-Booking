/* eslint-disable react-refresh/only-export-components */
import React, { Suspense } from 'react';
import { AppPageLoader } from '../../shared/components';
import { CheckoutGuard } from '../../features/seat-hold/guards/CheckoutGuard';
import { CheckoutProvider } from '../../features/booking/context/CheckoutContext';
import { ProtectedRoute } from './guards';

// Lazy load pages
const CheckoutPage = React.lazy(() => import('../../features/booking/pages/CheckoutPage'));
const PaymentPage = React.lazy(() => import('../../features/booking/pages/PaymentPage'));
const PaymentSuccessPage = React.lazy(() => import('../../features/booking/pages/PaymentSuccessPage'));
const PaymentFailedPage = React.lazy(() => import('../../features/booking/pages/PaymentFailedPage'));
const BookingConfirmationPage = React.lazy(() => import('../../features/booking/pages/BookingConfirmationPage'));

export const checkoutRoutes = [
  {
    path: '/checkout',
    element: (
      <ProtectedRoute>
        {/* We need the activeHold for checkout, so we wrap in CheckoutGuard from seat-hold */}
        <CheckoutGuard />
      </ProtectedRoute>
    ),
    children: [
      {
        element: <CheckoutProvider><React.Outlet /></CheckoutProvider>,
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<AppPageLoader />}>
                <CheckoutPage />
              </Suspense>
            ),
            title: 'Checkout',
            requiresAuth: true
          },
          {
            path: 'payment',
            element: (
              <Suspense fallback={<AppPageLoader />}>
                <PaymentPage />
              </Suspense>
            ),
            title: 'Payment',
            requiresAuth: true
          },
          {
            path: 'payment-success',
            element: (
              <Suspense fallback={<AppPageLoader />}>
                <PaymentSuccessPage />
              </Suspense>
            ),
            title: 'Payment Success',
            requiresAuth: true
          },
          {
            path: 'payment-failed',
            element: (
              <Suspense fallback={<AppPageLoader />}>
                <PaymentFailedPage />
              </Suspense>
            ),
            title: 'Payment Failed',
            requiresAuth: true
          },
          {
            path: 'confirmation',
            element: (
              <Suspense fallback={<AppPageLoader />}>
                <BookingConfirmationPage />
              </Suspense>
            ),
            title: 'Booking Confirmation',
            requiresAuth: true
          }
        ]
      }
    ]
  }
];
