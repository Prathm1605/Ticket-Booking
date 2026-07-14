import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Button, Grid, Chip, Divider, Skeleton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useEventDetails } from '../hooks/useEventDetails';
import { AppImage } from '../../../shared/components/image/AppImage';
import { formatCurrency, formatDuration, formatDate } from '../../../shared/utils/formatters';

const EventDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: event, isLoading, isError } = useEventDetails(id);

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Skeleton variant="text" width={100} sx={{ mb: 4 }} />
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Skeleton variant="rectangular" height={500} sx={{ borderRadius: 2 }} />
          </Grid>
          <Grid item xs={12} md={8}>
            <Skeleton variant="text" height={60} width="80%" sx={{ mb: 2 }} />
            <Skeleton variant="rectangular" height={40} width="60%" sx={{ mb: 4 }} />
            <Skeleton variant="rectangular" height={200} sx={{ mb: 4 }} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (isError || !event) {
    return (
      <Container maxWidth="lg" sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h4" color="error" gutterBottom>Event not found</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          The event you are looking for does not exist or has been removed.
        </Typography>
        <Button variant="contained" onClick={() => navigate(-1)}>Go Back</Button>
      </Container>
    );
  }

  return (
    <Box>
      {/* SEO Placeholder: <title>{event.title} | Ticket Booking</title> <meta name="description" content={event.shortDescription} /> */}
      
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={() => navigate(-1)}
          sx={{ mb: 4 }}
          color="inherit"
        >
          Back
        </Button>

        <Grid container spacing={6}>
          {/* Left Column: Poster */}
          <Grid item xs={12} md={4}>
            <Box sx={{ position: 'sticky', top: 24 }}>
              <AppImage 
                src={event.posterUrl} 
                alt={event.title} 
                aspectRatio="3/4"
                sx={{ borderRadius: 3, boxShadow: 3, mb: 3 }}
              />
            </Box>
          </Grid>

          {/* Right Column: Details */}
          <Grid item xs={12} md={8}>
            <Typography variant="h3" component="h1" fontWeight={800} gutterBottom>
              {event.title}
            </Typography>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
              {event.certificate && (
                <Chip label={event.certificate} variant="outlined" sx={{ fontWeight: 600, fontSize: '1rem' }} />
              )}
              {event.genre && (
                <Chip label={event.genre} sx={{ bgcolor: 'action.hover', fontSize: '1rem' }} />
              )}
              {event.language && (
                <Chip label={event.language} variant="outlined" sx={{ fontSize: '1rem' }} />
              )}
              {event.durationMinutes && (
                <Chip label={formatDuration(event.durationMinutes)} variant="outlined" sx={{ fontSize: '1rem' }} />
              )}
            </Box>

            <Box sx={{ bgcolor: 'background.paper', p: 3, borderRadius: 2, mb: 4, border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Starting from
              </Typography>
              <Typography variant="h4" color="primary.main" fontWeight={700} sx={{ mb: 3 }}>
                {formatCurrency(event.startingPrice)}
              </Typography>
              <Button 
                variant="contained" 
                size="large" 
                fullWidth
                // Transition to Show Selection (Module 9)
                onClick={() => navigate(`/events/${event.id}/shows`)}
                sx={{ py: 1.5, fontSize: '1.1rem', fontWeight: 700 }}
              >
                Book Tickets
              </Button>
            </Box>

            <Typography variant="h5" fontWeight={700} gutterBottom>
              About the Event
            </Typography>
            <Typography variant="body1" sx={{ whiteSpace: 'pre-line', mb: 4, color: 'text.secondary', lineHeight: 1.8 }}>
              {event.description}
            </Typography>

            <Divider sx={{ my: 4 }} />

            <Typography variant="h5" fontWeight={700} gutterBottom sx={{ mb: 3 }}>
              Upcoming Shows Preview
            </Typography>
            
            {event.upcomingShows && event.upcomingShows.length > 0 ? (
              <Grid container spacing={2}>
                {event.upcomingShows.slice(0, 4).map((show) => (
                  <Grid item xs={12} sm={6} key={show.id}>
                    <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                      <Typography variant="subtitle1" fontWeight={600}>
                        {formatDate(show.startTime, { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {show.venueName}, {show.venueCity}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Typography variant="body1" color="text.secondary">
                No upcoming shows scheduled at this time.
              </Typography>
            )}
            
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default EventDetailsPage;
