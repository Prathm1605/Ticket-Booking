import React from 'react';
import PropTypes from 'prop-types';
import { Breadcrumbs, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

/**
 * AppBreadcrumb
 * 
 * Reusable breadcrumb navigation component.
 * 
 * @example
 * <AppBreadcrumb items={[{ label: 'Home', path: '/' }, { label: 'Events' }]} />
 */
const AppBreadcrumb = ({ items, ...props }) => {
  return (
    <Breadcrumbs aria-label="breadcrumb" {...props}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        
        if (isLast || !item.path) {
          return (
            <Typography key={index} color="text.primary">
              {item.label}
            </Typography>
          );
        }

        return (
          <Link
            key={index}
            component={RouterLink}
            to={item.path}
            color="inherit"
            underline="hover"
          >
            {item.label}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
};

AppBreadcrumb.propTypes = {
  /** Array of breadcrumb items */
  items: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.node.isRequired,
    path: PropTypes.string,
  })).isRequired,
};

export default AppBreadcrumb;
