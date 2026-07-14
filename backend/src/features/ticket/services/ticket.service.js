import QRCode from 'qrcode';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';
import * as ticketRepo from '../repositories/ticket.repository.js';

export const getMyTickets = async (userId, query) => {
  const { page, limit, includeCancelled } = query;
  const skip = (page - 1) * limit;

  const { items, total } = await ticketRepo.findCustomerTicketsWithRelations(userId, skip, limit, includeCancelled);

  const formattedTickets = items.map(ticket => {
    const showInfo = ticket.bookingSeats[0]?.showSeat?.show;
    return {
      bookingId: ticket.id,
      bookingReference: ticket.bookingReference,
      bookingStatus: ticket.status,
      totalAmount: Number(ticket.totalAmount),
      event: {
        title: showInfo?.event?.title,
        posterUrl: showInfo?.event?.posterUrl
      },
      show: {
        startTime: showInfo?.startTime
      },
      venue: {
        name: showInfo?.venue?.name,
        city: showInfo?.venue?.city
      }
    };
  });

  return {
    tickets: formattedTickets,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const getTicketDetails = async (userId, bookingId) => {
  const booking = await ticketRepo.findTicketByBookingIdWithRelations(bookingId, userId);

  if (!booking) {
    throw new AppError('Ticket not found or you do not own it', 404, ERROR_CODES.TICKET_NOT_FOUND);
  }

  if (booking.status !== 'BOOKING_CONFIRMED') {
    if (booking.status === 'CANCELLED') {
      throw new AppError('Cannot generate ticket for cancelled booking', 400, ERROR_CODES.BOOKING_CANNOT_BE_CANCELLED);
    }
    throw new AppError('Booking is not confirmed yet', 400, ERROR_CODES.BOOKING_NOT_CONFIRMED);
  }

  if (!booking.qrToken) {
    throw new AppError('Ticket QR token not generated properly', 500, ERROR_CODES.INVALID_QR_TOKEN);
  }

  let qrCodeBase64;
  try {
    qrCodeBase64 = await QRCode.toDataURL(booking.qrToken);
  } catch (error) {
    console.error('Failed to generate QR Code:', error);
    throw new AppError('Failed to generate QR Code', 500, ERROR_CODES.INTERNAL_SERVER_ERROR);
  }

  const showInfo = booking.bookingSeats[0]?.showSeat?.show;

  return {
    bookingId: booking.id,
    bookingReference: booking.bookingReference,
    bookingStatus: booking.status,
    totalAmount: Number(booking.totalAmount),
    qrToken: booking.qrToken,
    qrCode: qrCodeBase64,
    event: {
      title: showInfo?.event?.title,
      posterUrl: showInfo?.event?.posterUrl,
      description: showInfo?.event?.description,
      language: showInfo?.event?.language,
      genre: showInfo?.event?.genre,
      certificate: showInfo?.event?.certificate,
      durationMinutes: showInfo?.event?.durationMinutes
    },
    show: {
      startTime: showInfo?.startTime,
      endTime: showInfo?.endTime,
      screenFormat: showInfo?.screenFormat
    },
    venue: {
      name: showInfo?.venue?.name,
      address: showInfo?.venue?.address,
      city: showInfo?.venue?.city,
      state: showInfo?.venue?.state
    },
    hall: {
      name: showInfo?.hall?.name
    },
    seats: booking.bookingSeats.map(bs => ({
      row: bs.showSeat.seat.rowIdentifier,
      number: bs.showSeat.seat.seatNumber,
      category: bs.showSeat.seat.seatCategory.name
    }))
  };
};
