import React from 'react';
import PropTypes from 'prop-types';
import { Box, Typography, Button, Skeleton } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { AppImage } from '../../../shared/components/image/AppImage';
import { ROUTES } from '../../../shared/constants/routes';

// Assuming we might use a simple flex scroll for the carousel or just show a top featured event.
// For simplicity and dependency-light, we'll build a CSS scroll-snap carousel.
export const FeaturedCarousel = ({ events, isLoading }) => {
  const navigate = useNavigate();

  if (isLoading) {
    return <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 3, mb: 6 }} />;
  }

  if (!events || events.length === 0) {
    return null;
  }

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        overflowX: 'auto', 
        scrollSnapType: 'x mandatory',
        gap: 2,
        pb: 2,
        mb: 4,
        '&::-webkit-scrollbar': { height: 8 },
        '&::-webkit-scrollbar-thumb': { backgroundColor: 'action.disabled', borderRadius: 4 },
      }}
    >
      {events.map((event) => (
        <Box 
          key={event.id}
          sx={{
            minWidth: { xs: '100%', md: '80%' },
            scrollSnapAlign: 'start',
            position: 'relative',
            borderRadius: 3,
            overflow: 'hidden',
            height: { xs: 300, md: 450 },
            flexShrink: 0,
          }}
        >
          <AppImage 
            src={event.heroImageUrl} 
            alt={event.title} 
            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <Box 
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)',
              p: { xs: 3, md: 6 },
              color: 'common.white'
            }}
          >
            <Typography variant="h3" component="h2" fontWeight={800} gutterBottom sx={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
              {event.title}
            </Typography>
            <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 800, display: { xs: 'none', sm: 'block' } }}>
              {event.featuredText}
            </Typography>
            <Button 
              variant="contained" 
              color="primary" 
              size="large"
              onClick={() => navigate(`${ROUTES.EVENTS || '/events'}/${event.id}`)}
              sx={{ px: 4, py: 1.5, fontWeight: 700 }}
            >
              Get Tickets
            </Button>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

FeaturedCarousel.propTypes = {
  events: PropTypes.array,
  isLoading: PropTypes.bool,
};
