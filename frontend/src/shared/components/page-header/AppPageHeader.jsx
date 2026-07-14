import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography } from '@mui/material';
import AppBreadcrumb from '../breadcrumb/AppBreadcrumb';

/**
 * AppPageHeader
 * 
 * Standard page header component. Can include breadcrumbs, title, description, and action buttons.
 * 
 * @example
 * <AppPageHeader 
 *   title="Events" 
 *   breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Events' }]}
 *   action={<AppButton>Create Event</AppButton>}
 * />
 */
const AppPageHeader = ({ title, description, breadcrumbs, action, ...props }) => {
  return (
    <Box sx={{ mb: 4, display: 'flex', flexDirection: 'column', gap: 1 }} {...props}>
      {breadcrumbs && <AppBreadcrumb items={breadcrumbs} sx={{ mb: 1 }} />}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" component="h1" fontWeight={700} color="text.primary">
            {title}
          </Typography>
          {description && (
            <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
              {description}
            </Typography>
          )}
        </Box>
        {action && (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {action}
          </Box>
        )}
      </Box>
    </Box>
  );
};

AppPageHeader.propTypes = {
  /** The main title of the page */
  title: PropTypes.node.isRequired,
  /** Optional description underneath the title */
  description: PropTypes.node,
  /** Array of breadcrumb items */
  breadcrumbs: PropTypes.array,
  /** Optional action area (e.g. primary button) */
  action: PropTypes.node,
};

AppPageHeader.defaultProps = {
  description: null,
  breadcrumbs: null,
  action: null,
};

export default AppPageHeader;
