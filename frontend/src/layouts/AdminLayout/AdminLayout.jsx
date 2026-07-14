import React from 'react';
import { Outlet } from 'react-router-dom';
import AppShell from '../AppShell';
import { adminNavigation } from '../../navigation/admin.navigation';

const AdminLayout = () => {
  return (
    <AppShell navigation={adminNavigation} title="Admin Portal">
      <Outlet />
    </AppShell>
  );
};

export default AdminLayout;
