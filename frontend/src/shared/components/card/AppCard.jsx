import React from 'react';
import PropTypes from 'prop-types';
import { Card as MuiCard } from '@mui/material';

/**
 * AppCard
 * 
 * Reusable card component wrapping Material UI Card.
 * Can be composed with CardContent, CardHeader, etc. natively.
 * 
 * @example
 * <AppCard>
 *   <CardHeader title="Title" />
 *   <CardContent>Content...</CardContent>
 * </AppCard>
 */
const AppCard = React.forwardRef(({ children, ...props }, ref) => {
  return (
    <MuiCard ref={ref} {...props}>
      {children}
    </MuiCard>
  );
});

AppCard.displayName = 'AppCard';

AppCard.propTypes = {
  /** The content of the card */
  children: PropTypes.node.isRequired,
};

// Also export the sub-components for convenience if needed, though they can be imported from MUI.
export default AppCard;
