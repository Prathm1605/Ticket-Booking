import React from 'react';
import PropTypes from 'prop-types';
import { Button as MuiButton, CircularProgress } from '@mui/material';

/**
 * AppButton
 * 
 * Reusable button component wrapping Material UI Button.
 * Provides built-in loading state.
 * 
 * @example
 * <AppButton variant="contained" color="primary" isLoading={false} onClick={handleClick}>
 *   Submit
 * </AppButton>
 */
const AppButton = React.forwardRef(({ 
  children, 
  isLoading, 
  disabled, 
  startIcon,
  endIcon,
  ...props 
}, ref) => {
  return (
    <MuiButton
      ref={ref}
      disabled={disabled || isLoading}
      startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : startIcon}
      endIcon={isLoading ? null : endIcon}
      {...props}
    >
      {children}
    </MuiButton>
  );
});

AppButton.displayName = 'AppButton';

AppButton.propTypes = {
  /** The content of the button */
  children: PropTypes.node.isRequired,
  /** If true, shows a loading spinner and disables the button */
  isLoading: PropTypes.bool,
  /** If true, the button is disabled */
  disabled: PropTypes.bool,
  /** Element placed before the children */
  startIcon: PropTypes.node,
  /** Element placed after the children */
  endIcon: PropTypes.node,
};

AppButton.defaultProps = {
  isLoading: false,
  disabled: false,
  startIcon: null,
  endIcon: null,
};

export default AppButton;
