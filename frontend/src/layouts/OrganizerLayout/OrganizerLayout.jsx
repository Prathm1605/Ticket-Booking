import React from 'react';
import { Outlet } from 'react-router-dom';
import AppShell from '../AppShell';
import { organizerNavigation } from '../../navigation/organizer.navigation';

const OrganizerLayout = () => {
  return (
    <AppShell navigation={organizerNavigation} title="Organizer Portal">
      <Outlet />
    </AppShell>
  );
};

export default OrganizerLayout;
