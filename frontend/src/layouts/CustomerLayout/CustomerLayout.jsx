import React from 'react';
import { Outlet } from 'react-router-dom';
import AppShell from '../AppShell';
import { customerNavigation } from '../../navigation/customer.navigation';

const CustomerLayout = () => {
  return (
    <AppShell navigation={customerNavigation} title="Customer Portal">
      <Outlet />
    </AppShell>
  );
};

export default CustomerLayout;
