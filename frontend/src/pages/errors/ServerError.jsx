import React from 'react';
import { AppErrorState, AppButton } from '../../shared/components';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../shared/constants/routes';

const ServerError = () => {
  const navigate = useNavigate();

  return (
    <AppErrorState 
      title="500 - Internal Server Error"
      description="Something went wrong on our end. Please try again later."
      action={<AppButton onClick={() => navigate(ROUTES.HOME)}>Return to Home</AppButton>}
    />
  );
};

export default ServerError;
