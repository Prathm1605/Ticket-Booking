import { formatDate, formatTime } from '../../../shared/utils/formatters';
import { TICKET_STATUS } from '../constants/ticket.constants';

export const mapTicketStatus = (bookingStatus, eventDate) => {
  if (bookingStatus === 'CANCELLED') return TICKET_STATUS.CANCELLED;
  
  // Example logic: if the event date has passed, it's expired.
  // In a real system, you might check if they actually attended.
  const isPast = new Date(eventDate) < new Date();
  if (isPast && bookingStatus === 'CONFIRMED') return TICKET_STATUS.EXPIRED;
  
  // The backend uses BOOKING_CONFIRMED, we map it to TICKET_STATUS
  return TICKET_STATUS.CONFIRMED;
};

export const groupSeatsByCategory = (seats) => {
  if (!seats || !Array.isArray(seats)) return [];
  const grouped = {};

  seats.forEach((seatObj) => {
    // The backend structure from the repo:
    // ticket.bookingSeats[0]?.showSeat?.seat?.category
    // Adjust based on typical payload structure
    const showSeat = seatObj.showSeat || seatObj;
    const category = showSeat.seat?.category || 'General';
    const row = showSeat.seat?.seatRow || '';
    const number = showSeat.seat?.seatNumber || '';

    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(`${row}${number}`);
  });

  return Object.entries(grouped).map(([category, seatLabels]) => ({
    category,
    labels: seatLabels.join(', '),
    count: seatLabels.length
  }));
};

export const mapTicketListItem = (backendTicket) => {
  if (!backendTicket) return null;

  const showInfo = backendTicket.show || backendTicket.eventInfo || {};
  const eventInfo = showInfo.event || backendTicket.event || {};
  const venueInfo = eventInfo.venue || {};

  return {
    id: backendTicket.bookingId || backendTicket.id,
    reference: backendTicket.bookingReference,
    status: mapTicketStatus(backendTicket.bookingStatus, showInfo.startTime),
    amount: backendTicket.totalAmount,
    
    event: {
      name: eventInfo.title || 'Unknown Event',
      posterUrl: eventInfo.posterImageUrl || null,
    },
    venue: {
      name: venueInfo.name || 'Unknown Venue',
      city: venueInfo.city || '',
    },
    show: {
      date: showInfo.startTime ? formatDate(showInfo.startTime) : 'TBD',
      time: showInfo.startTime ? formatTime(showInfo.startTime) : 'TBD',
    },
    seatCount: backendTicket.seats?.length || backendTicket.ticketsCount || 0
  };
};

export const mapTicketDetails = (backendTicket) => {
  if (!backendTicket) return null;

  const showInfo = backendTicket.show || {};
  const eventInfo = showInfo.event || {};
  const venueInfo = eventInfo.venue || {};

  return {
    id: backendTicket.bookingId || backendTicket.id,
    reference: backendTicket.bookingReference,
    status: mapTicketStatus(backendTicket.bookingStatus, showInfo.startTime),
    amount: backendTicket.totalAmount,
    qrCodeBase64: backendTicket.qrCodeBase64 || backendTicket.qrCode || null,
    
    event: {
      name: eventInfo.title || 'Unknown Event',
      posterUrl: eventInfo.posterImageUrl || null,
      description: eventInfo.description || '',
    },
    venue: {
      name: venueInfo.name || 'Unknown Venue',
      address: venueInfo.address || '',
      city: venueInfo.city || '',
      state: venueInfo.state || '',
      zipCode: venueInfo.zipCode || '',
    },
    show: {
      date: showInfo.startTime ? formatDate(showInfo.startTime) : 'TBD',
      time: showInfo.startTime ? formatTime(showInfo.startTime) : 'TBD',
      hall: showInfo.hall?.name || 'Main Hall',
    },
    seats: groupSeatsByCategory(backendTicket.seats || backendTicket.bookingSeats)
  };
};
