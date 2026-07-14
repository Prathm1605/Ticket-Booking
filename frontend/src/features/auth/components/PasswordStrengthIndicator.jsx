import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, LinearProgress } from '@mui/material';
import { calculatePasswordStrength } from '../utils/auth.utils';

export const PasswordStrengthIndicator = ({ password }) => {
  const strength = calculatePasswordStrength(password);
  
  // Mapping score (0-4) to colors and labels
  const getStrengthData = () => {
    switch (strength) {
      case 0: return { color: 'error.main', value: 0, label: 'Very Weak' };
      case 1: return { color: 'error.main', value: 25, label: 'Weak' };
      case 2: return { color: 'warning.main', value: 50, label: 'Fair' };
      case 3: return { color: 'info.main', value: 75, label: 'Good' };
      case 4: return { color: 'success.main', value: 100, label: 'Strong' };
      default: return { color: 'error.main', value: 0, label: 'Very Weak' };
    }
  };

  const { color, value, label } = getStrengthData();

  if (!password) {
    return null; // Don't show if empty
  }

  return (
    <Box sx={{ width: '100%', mt: 1, mb: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
        <Typography variant="caption" color="text.secondary">
          Password Strength
        </Typography>
        <Typography variant="caption" sx={{ color, fontWeight: 600 }}>
          {label}
        </Typography>
      </Box>
      <LinearProgress 
        variant="determinate" 
        value={value} 
        sx={{ 
          height: 6, 
          borderRadius: 1,
          backgroundColor: 'action.hover',
          '& .MuiLinearProgress-bar': {
            backgroundColor: color,
            borderRadius: 1,
          }
        }} 
      />
    </Box>
  );
};

PasswordStrengthIndicator.propTypes = {
  password: PropTypes.string,
};
