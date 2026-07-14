import React from 'react';
import { Outlet } from 'react-router-dom';
import { AuthInitializer } from '../../features/auth/components/AuthInitializer';
import { SessionExpiredHandler } from '../../features/auth/components/SessionExpiredHandler';

export const AppRoot = () => {
  return (
    <AuthInitializer>
      <SessionExpiredHandler />
      <Outlet />
    </AuthInitializer>
  );
};
