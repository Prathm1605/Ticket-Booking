import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Button, Skeleton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useShows } from '../hooks/useShows';
import { useEventDetails } from '../../event-discovery/hooks/useEventDetails';
import { DateSelector } from '../components/DateSelector';
import { ShowTimeList } from '../components/ShowTimeList';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '../../../shared/api/queryKeys';
import { showService } from '../services/show.service';
import { mapSeatLayout } from '../mappers/seat.mapper';

const ShowSelectionPage = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [selectedDate, setSelectedDate] = useState(() => {
    // Default to today
    return new Date().toISOString().split('T')[0];
  });

  const { data: event, isLoading: isEventLoading } = useEventDetails(eventId);
  const { data: shows, isLoading: isShowsLoading } = useShows(eventId, { date: selectedDate });

  // Prefetch seat layout on show selection
  const handleSelectShow = (showId) => {
    // Eagerly prefetch the seat layout
    queryClient.prefetchQuery({
      queryKey: QUERY_KEYS.DISCOVERY.SHOW_SEATS(showId),
      queryFn: async () => {
        const response = await showService.getShowSeats(showId);
        return mapSeatLayout(response.data);
      },
      staleTime: 30 * 1000,
    });

    // Navigate to seat map
    navigate(`/shows/${showId}/seats`); // Adjust route based on layout
  };

  if (isEventLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Skeleton variant="text" width={200} height={40} sx={{ mb: 4 }} />
        <Skeleton variant="rectangular" height={100} sx={{ mb: 4 }} />
        <Skeleton variant="rectangular" height={400} />
      </Container>
    );
  }

  return (
    <Box sx={{ py: { xs: 4, md: 6 }, bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="lg">
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={() => navigate(-1)}
          sx={{ mb: 3 }}
          color="inherit"
        >
          Back to Event
        </Button>

        <Typography variant="h3" component="h1" fontWeight={800} gutterBottom>
          {event?.title}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
          {event?.genre} • {event?.language} • {event?.certificate}
        </Typography>

        <Box sx={{ mb: 4 }}>
          <DateSelector 
            selectedDate={selectedDate} 
            onSelectDate={setSelectedDate} 
          />
        </Box>

        {isShowsLoading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Skeleton variant="rectangular" height={150} sx={{ borderRadius: 2 }} />
            <Skeleton variant="rectangular" height={150} sx={{ borderRadius: 2 }} />
          </Box>
        ) : (
          <ShowTimeList 
            shows={shows} 
            onSelectShow={handleSelectShow} 
          />
        )}
      </Container>
    </Box>
  );
};

export default ShowSelectionPage;
