import React from 'react';
import { AppEmptyState, AppButton } from '../../shared/components';

const Offline = () => {
  return (
    <AppEmptyState 
      title="You are offline"
      description="Please check your internet connection and try again."
      icon={<span style={{ fontSize: '64px' }}>📡</span>}
      action={<AppButton onClick={() => window.location.reload()}>Retry Connection</AppButton>}
    />
  );
};

export default Offline;
