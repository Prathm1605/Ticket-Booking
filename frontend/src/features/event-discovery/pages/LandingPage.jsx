import React from 'react';
import { Container, Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { HeroBanner } from '../components/HeroBanner';
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { EventGrid } from '../components/EventGrid';
import { useFeaturedEvents } from '../hooks/useFeaturedEvents';
import { useEvents } from '../hooks/useEvents';
import { ROUTES } from '../../../shared/constants/routes';

const LandingPage = () => {
  const navigate = useNavigate();
  const { data: featuredEvents, isLoading: isFeaturedLoading } = useFeaturedEvents();
  
  // Fetch a small list of upcoming events for the preview section
  const { data: eventsData, isLoading: isEventsLoading } = useEvents({ limit: 4, sort: 'date_asc' });

  return (
    <Box>
      {/* SEO Placeholder: <title>Ticket Booking | Home</title> <meta name="description" content="..." /> */}
      
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <HeroBanner />
        
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" fontWeight={700} gutterBottom sx={{ mb: 3 }}>
            Featured Events
          </Typography>
          <FeaturedCarousel events={featuredEvents} isLoading={isFeaturedLoading} />
        </Box>

        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h4" component="h2" fontWeight={700}>
              Upcoming Events
            </Typography>
            <Button 
              variant="text" 
              color="primary" 
              onClick={() => navigate(ROUTES.EVENTS || '/events')}
              sx={{ fontWeight: 600 }}
            >
              View All
            </Button>
          </Box>
          
          <EventGrid 
            events={eventsData?.data?.events} 
            isLoading={isEventsLoading} 
            hasActiveFilters={false} 
          />
        </Box>
      </Container>
    </Box>
  );
};

export default LandingPage;
