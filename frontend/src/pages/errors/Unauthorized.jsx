import React from 'react';
import { AppNoPermission, AppButton } from '../../shared/components';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../shared/constants/routes';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <AppNoPermission 
      title="403 - Unauthorized Access"
      description="You do not have the required permissions to view this page."
      action={<AppButton onClick={() => navigate(ROUTES.HOME)}>Return to Home</AppButton>}
    />
  );
};

export default Unauthorized;
