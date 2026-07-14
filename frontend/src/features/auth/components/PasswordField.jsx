import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { IconButton, InputAdornment } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { AppTextField } from '../../../shared/components';

export const PasswordField = React.forwardRef((props, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  return (
    <AppTextField
      ref={ref}
      type={showPassword ? 'text' : 'password'}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              aria-label="toggle password visibility"
              onClick={handleClickShowPassword}
              onMouseDown={handleMouseDownPassword}
              edge="end"
            >
              {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </IconButton>
          </InputAdornment>
        ),
        ...props.InputProps
      }}
      {...props}
    />
  );
});

PasswordField.displayName = 'PasswordField';

PasswordField.propTypes = {
  InputProps: PropTypes.object,
};
