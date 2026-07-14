import React from 'react';
import PropTypes from 'prop-types';
import { Box, Paper, Typography } from '@mui/material';
import { AuthHeader } from './AuthHeader';
import { AuthFooter } from './AuthFooter';

export const AuthFormContainer = ({ title, description, children }) => {
  return (
    <Box 
      sx={{ 
        width: { xs: '100%', md: '50%' },
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center',
        px: { xs: 3, sm: 6, md: 8, lg: 12 },
        py: 4,
      }}
    >
      <AuthHeader />
      
      <Paper elevation={0} sx={{ bg: 'transparent' }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          {title}
        </Typography>
        {description && (
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            {description}
          </Typography>
        )}
        
        {children}
      </Paper>

      <AuthFooter />
    </Box>
  );
};

AuthFormContainer.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  children: PropTypes.node.isRequired,
};
