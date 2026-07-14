import React from 'react';
import PropTypes from 'prop-types';
import { Switch as MuiSwitch, FormControlLabel } from '@mui/material';

/**
 * AppSwitch
 * 
 * Reusable switch toggle component.
 * 
 * @example
 * <AppSwitch label="Enable Notifications" checked={checked} onChange={handleChange} />
 */
const AppSwitch = React.forwardRef(({ label, ...props }, ref) => {
  const switchControl = <MuiSwitch ref={ref} {...props} />;
  
  if (label) {
    return <FormControlLabel control={switchControl} label={label} />;
  }

  return switchControl;
});

AppSwitch.displayName = 'AppSwitch';

AppSwitch.propTypes = {
  /** Label to display next to the switch */
  label: PropTypes.node,
  /** If true, the component is checked */
  checked: PropTypes.bool,
  /** Callback fired when the state is changed */
  onChange: PropTypes.func,
};

AppSwitch.defaultProps = {
  label: null,
};

export default AppSwitch;
