import React from 'react';
import PropTypes from 'prop-types';
import { Box } from '@mui/material';

/**
 * AppForm
 * 
 * Reusable form container. Wraps children in a <form> tag and provides consistent spacing.
 * 
 * @example
 * <AppForm onSubmit={handleSubmit}>...</AppForm>
 */
const AppForm = ({ children, onSubmit, ...props }) => {
  return (
    <Box
      component="form"
      onSubmit={onSubmit}
      noValidate
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

AppForm.propTypes = {
  children: PropTypes.node.isRequired,
  onSubmit: PropTypes.func,
};

export default AppForm;
