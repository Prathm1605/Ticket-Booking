import React from 'react';
import { Container, Button, Box, Alert } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useTicket } from '../hooks/useTickets';
import { TicketLayout } from '../components/TicketLayout';
import { TicketQRCode } from '../components/TicketQRCode';
import { TicketInformation } from '../components/TicketInformation';
import { TicketStatusChip } from '../components/TicketStatusChip';
import { CalendarActions } from '../components/CalendarActions';
import { AppPageLoader, AppErrorState } from '../../../shared/components';

const TicketDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: ticket, isLoading, isError, error, refetch } = useTicket(id);

  // Requirement #5: Automatically refetch the latest ticket data once when navigating here
  React.useEffect(() => {
    refetch();
  }, [refetch]);

  if (isLoading) {
    return <AppPageLoader />;
  }

  if (isError || !ticket) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <AppErrorState 
          error={error} 
          message="We couldn't load your ticket details." 
          onRetry={() => navigate('/customer/tickets')}
          retryLabel="Back to My Tickets"
        />
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button 
        startIcon={<ArrowBackIcon />} 
        onClick={() => navigate('/customer/tickets')}
        sx={{ mb: 3 }}
      >
        Back to My Tickets
      </Button>

      {ticket.status === 'CANCELLED' && (
        <Alert severity="error" sx={{ mb: 3, maxWidth: 600, mx: 'auto' }}>
          This ticket has been cancelled and is no longer valid.
        </Alert>
      )}

      {ticket.status === 'EXPIRED' && (
        <Alert severity="info" sx={{ mb: 3, maxWidth: 600, mx: 'auto' }}>
          This event has already passed.
        </Alert>
      )}

      <TicketLayout>
        {/* Banner / Poster */}
        {ticket.event.posterUrl && (
          <Box 
            component="img" 
            src={ticket.event.posterUrl} 
            alt={ticket.event.name}
            sx={{ width: '100%', height: 200, objectFit: 'cover' }}
          />
        )}
        
        {/* Status Chip overlay or header */}
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'center', bgcolor: 'background.default' }}>
          <TicketStatusChip status={ticket.status} />
        </Box>

        <TicketInformation ticket={ticket} />

        <Box sx={{ bgcolor: 'background.default', py: 3, borderTop: '1px dashed', borderColor: 'divider' }}>
          <TicketQRCode qrCodeBase64={ticket.qrCodeBase64} status={ticket.status} />
        </Box>
      </TicketLayout>

      <Box sx={{ maxWidth: 600, mx: 'auto', mt: 3 }}>
        <CalendarActions bookingId={ticket.id} />
      </Box>
    </Container>
  );
};

export default TicketDetailsPage;
