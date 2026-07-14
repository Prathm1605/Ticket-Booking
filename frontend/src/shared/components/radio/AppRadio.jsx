import React from 'react';
import PropTypes from 'prop-types';
import { Radio as MuiRadio, FormControlLabel } from '@mui/material';

/**
 * AppRadio
 * 
 * Reusable radio button component.
 * 
 * @example
 * <AppRadio label="Option A" value="A" />
 */
const AppRadio = React.forwardRef(({ label, ...props }, ref) => {
  const radio = <MuiRadio ref={ref} {...props} />;
  
  if (label) {
    return <FormControlLabel control={radio} label={label} />;
  }

  return radio;
});

AppRadio.displayName = 'AppRadio';

AppRadio.propTypes = {
  /** Label to display next to the radio button */
  label: PropTypes.node,
  /** The value of the component */
  value: PropTypes.any,
  /** If true, the component is checked */
  checked: PropTypes.bool,
  /** Callback fired when the state is changed */
  onChange: PropTypes.func,
};

AppRadio.defaultProps = {
  label: null,
};

export default AppRadio;
