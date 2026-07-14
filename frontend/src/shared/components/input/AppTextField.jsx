import React from 'react';
import PropTypes from 'prop-types';
import { TextField as MuiTextField } from '@mui/material';

/**
 * AppTextField
 * 
 * Reusable text input component wrapping Material UI TextField.
 * 
 * @example
 * <AppTextField label="Email" name="email" value={value} onChange={handleChange} />
 */
const AppTextField = React.forwardRef(({ ...props }, ref) => {
  return (
    <MuiTextField
      ref={ref}
      variant="outlined"
      fullWidth
      {...props}
    />
  );
});

AppTextField.displayName = 'AppTextField';

AppTextField.propTypes = {
  /** The label for the input */
  label: PropTypes.node,
  /** The name attribute of the input */
  name: PropTypes.string,
  /** The value of the input */
  value: PropTypes.any,
  /** Callback fired when the value changes */
  onChange: PropTypes.func,
};

export default AppTextField;
