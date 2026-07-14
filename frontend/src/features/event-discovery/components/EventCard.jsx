import React from 'react';
import PropTypes from 'prop-types';
import { Card, CardContent, Typography, Box, Chip, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { AppImage } from '../../../shared/components/image/AppImage';
import { formatCurrency, formatDuration } from '../../../shared/utils/formatters';
import { ROUTES } from '../../../shared/constants/routes';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';
import { eventService } from '../services/event.service';
import { mapEventDetails } from '../mappers/event.mapper';

export const EventCard = ({ event }) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleNavigate = () => {
    // Navigate to event details
    // We will assume the route format is /events/:id
    const route = ROUTES.EVENTS ? `${ROUTES.EVENTS}/${event.id}` : `/events/${event.id}`;
    navigate(route);
  };

  const handlePrefetch = () => {
    queryClient.prefetchQuery({
      queryKey: QUERY_KEYS.DISCOVERY.EVENT_DETAILS(event.id),
      queryFn: async () => {
        const response = await eventService.getEventDetails(event.id);
        return mapEventDetails(response.data?.event);
      },
      staleTime: 5 * 60 * 1000,
    });
  };

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column', 
        borderRadius: 2,
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        }
      }}
      onMouseEnter={handlePrefetch}
      onFocus={handlePrefetch}
    >
      <Box sx={{ cursor: 'pointer' }} onClick={handleNavigate}>
        <AppImage 
          src={event.posterUrl} 
          alt={event.title} 
          aspectRatio="3/4"
        />
      </Box>
      
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
        <Typography 
          variant="h6" 
          component="h3" 
          gutterBottom 
          sx={{ 
            fontWeight: 700,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            lineHeight: 1.2,
            mb: 1.5,
            cursor: 'pointer',
          }}
          onClick={handleNavigate}
        >
          {event.title}
        </Typography>
        
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1.5 }}>
          {event.certificate && (
            <Chip label={event.certificate} size="small" variant="outlined" sx={{ fontWeight: 600 }} />
          )}
          {event.genre && (
            <Chip label={event.genre} size="small" sx={{ bgcolor: 'action.hover' }} />
          )}
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
          {event.language || 'Multiple Languages'}
        </Typography>
        
        {event.durationMinutes && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {formatDuration(event.durationMinutes)}
          </Typography>
        )}

        <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <Box>
            <Typography variant="caption" color="text.secondary" display="block">
              Starting from
            </Typography>
            <Typography variant="h6" color="primary.main" fontWeight={700}>
              {formatCurrency(event.startingPrice)}
            </Typography>
          </Box>
          <Button variant="contained" size="small" onClick={handleNavigate}>
            Book Now
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

EventCard.propTypes = {
  event: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    posterUrl: PropTypes.string,
    genre: PropTypes.string,
    language: PropTypes.string,
    certificate: PropTypes.string,
    durationMinutes: PropTypes.number,
    startingPrice: PropTypes.number,
  }).isRequired,
};
