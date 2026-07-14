import React from 'react';
import PropTypes from 'prop-types';
import { FormHelperText as MuiFormHelperText } from '@mui/material';

/**
 * AppFormHelperText
 * 
 * Reusable form helper text component.
 */
const AppFormHelperText = ({ children, error, ...props }) => {
  return (
    <MuiFormHelperText error={error} {...props}>
      {children}
    </MuiFormHelperText>
  );
};

AppFormHelperText.propTypes = {
  children: PropTypes.node,
  error: PropTypes.bool,
};

AppFormHelperText.defaultProps = {
  children: null,
  error: false,
};

export default AppFormHelperText;
