import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';

/**
 * AppEmptyState
 * 
 * Reusable empty state view.
 * 
 * @example
 * <AppEmptyState 
 *   title="No Bookings Found" 
 *   description="You haven't made any bookings yet." 
 *   action={<AppButton>Browse Events</AppButton>}
 * />
 */
const AppEmptyState = ({ title, description, image, action, ...props }) => {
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
      {image && (
        <Box sx={{ mb: 2 }}>
          {image}
        </Box>
      )}
      {title && (
        <Typography variant="h5" color="text.primary" fontWeight={600}>
          {title}
        </Typography>
      )}
      {description && (
        <Typography variant="body1" color="text.secondary" maxWidth="sm">
          {description}
        </Typography>
      )}
      {action && (
        <Box sx={{ mt: 2 }}>
          {action}
        </Box>
      )}
    </Box>
  );
};

AppEmptyState.propTypes = {
  /** The title of the empty state */
  title: PropTypes.node,
  /** The description text */
  description: PropTypes.node,
  /** An optional image or icon to display above the title */
  image: PropTypes.node,
  /** Optional action component (e.g. a button) */
  action: PropTypes.node,
};

AppEmptyState.defaultProps = {
  title: null,
  description: null,
  image: null,
  action: null,
};

export default AppEmptyState;
