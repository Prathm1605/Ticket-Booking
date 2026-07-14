import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import AppButton from '../button/AppButton';

/**
 * AppErrorState
 * 
 * Reusable error state view.
 * 
 * @example
 * <AppErrorState 
 *   title="Oops! Something went wrong" 
 *   description="We couldn't load the events." 
 *   onRetry={() => refetch()}
 * />
 */
const AppErrorState = ({ title, description, onRetry, ...props }) => {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center',
        textAlign: 'center',
        p: 4,
        gap: 2
      }} 
      {...props}
    >
      <Typography variant="h5" color="error.main" fontWeight={600}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body1" color="text.secondary" maxWidth="sm">
          {description}
        </Typography>
      )}
      {onRetry && (
        <Box sx={{ mt: 2 }}>
          <AppButton variant="outlined" color="primary" onClick={onRetry}>
            Try Again
          </AppButton>
        </Box>
      )}
    </Box>
  );
};

AppErrorState.propTypes = {
  /** The title of the error state */
  title: PropTypes.node,
  /** The description text */
  description: PropTypes.node,
  /** Callback fired when the retry button is clicked */
  onRetry: PropTypes.func,
};

AppErrorState.defaultProps = {
  title: 'An error occurred',
  description: 'Something went wrong while trying to process your request.',
  onRetry: null,
};

export default AppErrorState;
