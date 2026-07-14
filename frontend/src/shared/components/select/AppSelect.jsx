import React from 'react';
import PropTypes from 'prop-types';
import { FormControl, InputLabel, Select as MuiSelect, MenuItem, FormHelperText } from '@mui/material';

/**
 * AppSelect
 * 
 * Reusable select dropdown component.
 * 
 * @example
 * <AppSelect label="Role" options={[{label: 'Admin', value: 'admin'}]} value={role} onChange={setRole} />
 */
const AppSelect = React.forwardRef(({ 
  label, 
  options, 
  value, 
  onChange, 
  error, 
  helperText, 
  fullWidth, 
  ...props 
}, ref) => {
  const labelId = `${label}-select-label`;

  return (
    <FormControl fullWidth={fullWidth} error={error} variant="outlined">
      {label && <InputLabel id={labelId}>{label}</InputLabel>}
      <MuiSelect
        ref={ref}
        labelId={label ? labelId : undefined}
        label={label}
        value={value}
        onChange={onChange}
        {...props}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </MuiSelect>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
});

AppSelect.displayName = 'AppSelect';

AppSelect.propTypes = {
  /** The label for the select */
  label: PropTypes.node,
  /** Array of options to display */
  options: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.node.isRequired,
    value: PropTypes.any.isRequired,
  })).isRequired,
  /** The current value */
  value: PropTypes.any,
  /** Callback fired when the value changes */
  onChange: PropTypes.func,
  /** If true, the select will have an error state */
  error: PropTypes.bool,
  /** Helper text displayed below the select */
  helperText: PropTypes.node,
  /** If true, the select will take up the full width of its container */
  fullWidth: PropTypes.bool,
};

AppSelect.defaultProps = {
  label: null,
  value: '',
  error: false,
  helperText: null,
  fullWidth: true,
};

export default AppSelect;
