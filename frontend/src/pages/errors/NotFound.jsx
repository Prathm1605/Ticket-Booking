import React from 'react';
import { AppNotFound, AppButton } from '../../shared/components';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../shared/constants/routes';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <AppNotFound 
      title="404 - Page Not Found"
      description="The page you are looking for might have been removed, had its name changed, or is temporarily unavailable."
      action={<AppButton onClick={() => navigate(ROUTES.HOME)}>Go to Home</AppButton>}
    />
  );
};

export default NotFound;
