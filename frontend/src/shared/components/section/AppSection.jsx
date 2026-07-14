import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';

/**
 * AppSection
 * 
 * Reusable layout wrapper for distinct page sections.
 * 
 * @example
 * <AppSection title="Recent Bookings">
 *   <AppTable ... />
 * </AppSection>
 */
const AppSection = ({ title, description, action, children, ...props }) => {
  return (
    <Box component="section" sx={{ mb: 4 }} {...props}>
      {(title || description || action) && (
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            {title && (
              <Typography variant="h6" color="text.primary" fontWeight={600}>
                {title}
              </Typography>
            )}
            {description && (
              <Typography variant="body2" color="text.secondary">
                {description}
              </Typography>
            )}
          </Box>
          {action && <Box>{action}</Box>}
        </Box>
      )}
      <Box>
        {children}
      </Box>
    </Box>
  );
};

AppSection.propTypes = {
  /** The title of the section */
  title: PropTypes.node,
  /** A description text under the title */
  description: PropTypes.node,
  /** An action area aligned to the right */
  action: PropTypes.node,
  /** The content of the section */
  children: PropTypes.node.isRequired,
};

AppSection.defaultProps = {
  title: null,
  description: null,
  action: null,
};

export default AppSection;
