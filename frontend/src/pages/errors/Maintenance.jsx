import React from 'react';
import { AppEmptyState } from '../../shared/components';

const Maintenance = () => {
  return (
    <AppEmptyState 
      title="Under Maintenance"
      description="We are currently performing scheduled maintenance. We'll be back shortly!"
      icon={<span style={{ fontSize: '64px' }}>🛠️</span>}
    />
  );
};

export default Maintenance;
