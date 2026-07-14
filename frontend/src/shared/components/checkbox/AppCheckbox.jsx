import React from 'react';
import PropTypes from 'prop-types';
import { Checkbox as MuiCheckbox, FormControlLabel } from '@mui/material';

/**
 * AppCheckbox
 * 
 * Reusable checkbox component wrapping Material UI Checkbox.
 * 
 * @example
 * <AppCheckbox label="Accept Terms" checked={checked} onChange={handleChange} />
 */
const AppCheckbox = React.forwardRef(({ label, ...props }, ref) => {
  const checkbox = <MuiCheckbox ref={ref} {...props} />;
  
  if (label) {
    return <FormControlLabel control={checkbox} label={label} />;
  }

  return checkbox;
});

AppCheckbox.displayName = 'AppCheckbox';

AppCheckbox.propTypes = {
  /** Label to display next to the checkbox */
  label: PropTypes.node,
  /** If true, the component is checked */
  checked: PropTypes.bool,
  /** Callback fired when the state is changed */
  onChange: PropTypes.func,
};

AppCheckbox.defaultProps = {
  label: null,
};

export default AppCheckbox;
