import React from 'react';
import PropTypes from 'prop-types';
import { Box } from '@mui/material';

/**
 * AppFormField
 * 
 * Reusable form field container. Groups label, input, and helper text together.
 */
const AppFormField = ({ children, ...props }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        width: '100%',
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

AppFormField.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AppFormField;
