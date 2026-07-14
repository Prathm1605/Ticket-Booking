import React from 'react';
import PropTypes from 'prop-types';
import { Typography } from '@mui/material';

/**
 * AppFormLabel
 * 
 * Reusable form label component.
 */
const AppFormLabel = ({ children, required, ...props }) => {
  return (
    <Typography
      variant="subtitle2"
      component="label"
      color="text.primary"
      fontWeight={500}
      {...props}
    >
      {children}
      {required && <span style={{ color: 'red', marginLeft: 4 }}>*</span>}
    </Typography>
  );
};

AppFormLabel.propTypes = {
  children: PropTypes.node.isRequired,
  required: PropTypes.bool,
};

AppFormLabel.defaultProps = {
  required: false,
};

export default AppFormLabel;
