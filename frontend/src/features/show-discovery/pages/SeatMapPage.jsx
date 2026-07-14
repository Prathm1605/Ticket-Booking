import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Container, Typography, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { SeatSelectionProvider } from '../context/SeatSelectionProvider';
import { HoldProvider } from '../../seat-hold/context/HoldContext';
import { useSeatLayout } from '../hooks/useSeatLayout';
import { useRealtimeSeats } from '../../seat-hold/hooks/useRealtimeSeats';
import { SeatMapContainer } from '../components/SeatMapContainer';
import { SeatMap } from '../components/SeatMap';
import { SeatLegend } from '../components/SeatLegend';
import { SeatSummary } from '../components/SeatSummary';
import { ScreenIndicator } from '../components/ScreenIndicator';
import { SeatMapSkeleton } from '../components/SeatMapSkeleton';
import { EmptySeatMapStates } from '../components/EmptySeatMapStates';
import { ReconnectBanner } from '../../seat-hold/components/ReconnectBanner';
import { HoldExpiredDialog } from '../../seat-hold/components/HoldExpiredDialog';

const SeatMapPageContent = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  
  // Fetch static layout
  const { data: layout, isLoading, isError, refetch } = useSeatLayout(showId);
  
  // Mount real-time listeners for this show
  useRealtimeSeats(showId);

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <SeatMapSkeleton />
      </Container>
    );
  }

  if (isError) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <EmptySeatMapStates type="ERROR" onRetry={refetch} />
      </Container>
    );
  }

  if (!layout || !layout.seats || layout.seats.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <EmptySeatMapStates type="MISSING_LAYOUT" />
      </Container>
    );
  }

  const allSoldOut = layout.seats.every(seat => 
    seat.status === 'BOOKED' || seat.status === 'HELD' || seat.status === 'DISABLED'
  );

  if (allSoldOut) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <EmptySeatMapStates type="SOLD_OUT" />
      </Container>
    );
  }

  return (
    <Box sx={{ pb: 12, pt: 0 }}>
      <ReconnectBanner showId={showId} />
      <HoldExpiredDialog />
      
      <Container maxWidth="xl" sx={{ pt: { xs: 2, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <IconButton onClick={() => navigate(-1)} sx={{ mr: 2 }}>
            <ArrowBackIcon />
          </IconButton>
          <Box>
            <Typography variant="h5" fontWeight={700}>
              Select Seats
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Maximum 10 seats per booking
            </Typography>
          </Box>
        </Box>

        <SeatLegend categories={layout.categories} />

        <SeatMapContainer>
          <ScreenIndicator />
          <SeatMap layout={layout} />
        </SeatMapContainer>
      </Container>

      {/* Fixed bottom summary bar */}
      <Box 
        sx={{ 
          position: 'fixed', 
          bottom: 0, 
          left: 0, 
          right: 0, 
          px: { xs: 2, md: 4 }, 
          pb: { xs: 2, md: 4 }, 
          pt: 2,
          pointerEvents: 'none', // let clicks pass through the box...
          zIndex: 10,
        }}
      >
        <Box sx={{ pointerEvents: 'auto', maxWidth: 1200, mx: 'auto' }}>
          <SeatSummary />
        </Box>
      </Box>
    </Box>
  );
};

const SeatMapPage = () => {
  return (
    <HoldProvider>
      <SeatSelectionProvider>
        <SeatMapPageContent />
      </SeatSelectionProvider>
    </HoldProvider>
  );
};

export default SeatMapPage;
