import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProviders } from './app/providers';
import { RouterProvider } from 'react-router-dom';
import { router } from './app/router';
import { validateEnv } from './shared/config/env';

// Validate environment variables on startup
validateEnv();



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>
);
