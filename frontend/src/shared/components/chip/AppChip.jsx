import React from 'react';
import PropTypes from 'prop-types';
import { Chip as MuiChip } from '@mui/material';

/**
 * AppChip
 * 
 * Reusable chip component.
 * 
 * @example
 * <AppChip label="Active" color="success" />
 */
const AppChip = React.forwardRef(({ label, color, variant, ...props }, ref) => {
  return (
    <MuiChip
      ref={ref}
      label={label}
      color={color}
      variant={variant}
      {...props}
    />
  );
});

AppChip.displayName = 'AppChip';

AppChip.propTypes = {
  /** The content of the label */
  label: PropTypes.node.isRequired,
  /** The color of the component */
  color: PropTypes.oneOf(['default', 'primary', 'secondary', 'error', 'info', 'success', 'warning']),
  /** The variant to use */
  variant: PropTypes.oneOf(['filled', 'outlined']),
};

AppChip.defaultProps = {
  color: 'default',
  variant: 'filled',
};

export default AppChip;
