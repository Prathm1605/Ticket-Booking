import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Divider } from '@mui/material';

/**
 * AppFormSection
 * 
 * Groups related form fields together with an optional title and description.
 */
const AppFormSection = ({ title, description, children, ...props }) => {
  return (
    <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 2 }} {...props}>
      {(title || description) && (
        <Box>
          {title && (
            <Typography variant="h6" color="text.primary" gutterBottom={!description}>
              {title}
            </Typography>
          )}
          {description && (
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {description}
            </Typography>
          )}
          <Divider sx={{ mt: 1, mb: 1 }} />
        </Box>
      )}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {children}
      </Box>
    </Box>
  );
};

AppFormSection.propTypes = {
  /** The title of the section */
  title: PropTypes.node,
  /** The description of the section */
  description: PropTypes.node,
  /** Form fields */
  children: PropTypes.node.isRequired,
};

AppFormSection.defaultProps = {
  title: null,
  description: null,
};

export default AppFormSection;
