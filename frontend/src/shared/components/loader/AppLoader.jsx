import React from 'react';
import PropTypes from 'prop-types';
import { CircularProgress, Box, Typography } from '@mui/material';

/**
 * AppLoader
 * 
 * Reusable loading spinner component. Can be centered or inline.
 * 
 * @example
 * <AppLoader fullScreen text="Loading data..." />
 */
const AppLoader = ({ fullScreen, center, text, size, color }) => {
  const content = (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <CircularProgress size={size} color={color} />
      {text && <Typography variant="body2" color="text.secondary">{text}</Typography>}
    </Box>
  );

  if (fullScreen) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', width: '100vw' }}>
        {content}
      </Box>
    );
  }

  if (center) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4, width: '100%', height: '100%' }}>
        {content}
      </Box>
    );
  }

  return content;
};

AppLoader.propTypes = {
  /** If true, the loader will take up the full viewport */
  fullScreen: PropTypes.bool,
  /** If true, the loader will be centered in its container */
  center: PropTypes.bool,
  /** Optional text to display below the spinner */
  text: PropTypes.string,
  /** Size of the spinner */
  size: PropTypes.number,
  /** Color of the spinner */
  color: PropTypes.oneOf(['primary', 'secondary', 'error', 'info', 'success', 'warning', 'inherit']),
};

AppLoader.defaultProps = {
  fullScreen: false,
  center: true,
  text: null,
  size: 40,
  color: 'primary',
};

export default AppLoader;
