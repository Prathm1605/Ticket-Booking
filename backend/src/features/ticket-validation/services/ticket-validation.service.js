import prisma from '../../../config/db.config.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';
import * as validationRepo from '../repositories/ticket-validation.repository.js';
import logger from '../../../config/logger.config.js';

export const validateTicket = async (validatorId, qrToken) => {
  try {
    const result = await prisma.$transaction(async (tx) => {
      // 1. Booking Exists
      const booking = await validationRepo.findBookingByQrTokenTransaction(tx, qrToken);
      
      if (!booking) {
        throw new AppError('Invalid QR Token', 400, ERROR_CODES.INVALID_QR_TOKEN);
      }

      const showInfo = booking.bookingSeats[0]?.showSeat?.show;
      const maskedToken = qrToken.substring(0, 8) + '***';

      // 2. Payment is Successful
      const successfulPayment = booking.payments.find(p => p.status === 'SUCCESS');
      if (!successfulPayment) {
        throw new AppError('Payment not successful', 400, ERROR_CODES.PAYMENT_NOT_SUCCESSFUL);
      }

      // 3. Status is Confirmed
      if (booking.status !== 'BOOKING_CONFIRMED') {
        if (booking.status === 'CANCELLED') {
          throw new AppError('Booking is cancelled', 400, ERROR_CODES.BOOKING_CANCELLED);
        }
        throw new AppError('Booking not confirmed', 400, ERROR_CODES.BOOKING_NOT_CONFIRMED);
      }

      // 4. Show Availability (Not cancelled or completed)
      const now = new Date();
      if (showInfo?.endTime && now > showInfo.endTime) {
         throw new AppError('Show is no longer available', 400, ERROR_CODES.SHOW_NOT_AVAILABLE);
      }

      // 5. Duplicate Lock
      if (booking.checkedInAt !== null) {
        logger.info('DUPLICATE_TICKET_SCAN', { validatorId, bookingId: booking.id, qrToken: maskedToken });
        throw new AppError('Ticket already used', 400, ERROR_CODES.TICKET_ALREADY_USED);
      }

      // 6. Record Check-in
      const updatedBooking = await validationRepo.markTicketCheckedIn(tx, booking.id);

      logger.info('TICKET_VALIDATED', { validatorId, bookingId: booking.id, qrToken: maskedToken });

      return {
        valid: true,
        bookingReference: booking.bookingReference,
        customerName: `${booking.user.firstName} ${booking.user.lastName}`,
        event: showInfo?.event?.title,
        showTime: showInfo?.startTime,
        screenFormat: showInfo?.screenFormat,
        venue: showInfo?.venue?.name,
        hall: showInfo?.hall?.name,
        bookedSeats: booking.bookingSeats.map(bs => `${bs.showSeat.seat.rowIdentifier}${bs.showSeat.seat.seatNumber}`),
        checkedInAt: updatedBooking.checkedInAt
      };
    });

    return result;
  } catch (error) {
    if (error instanceof AppError) {
      // We purposefully mask it into a valid: false response format 
      // instead of throwing it so the controller can return 200 OK with valid: false 
      // but wait, if it's an API, usually 400 is fine.
      // The implementation plan says: Map AppError exceptions to clean { valid: false } outputs.
      return {
        valid: false,
        reason: error.message,
        errorCode: error.errorCode
      };
    }
    throw error;
  }
};

export const getValidationHistory = async (bookingId) => {
  const booking = await validationRepo.findValidationHistory(bookingId);

  if (!booking) {
    throw new AppError('Booking not found', 404, ERROR_CODES.BOOKING_NOT_FOUND);
  }

  const showInfo = booking.bookingSeats[0]?.showSeat?.show;

  // TODO: Future fields such as validatedBy, scannerDeviceId, and gateIdentifier 
  // can be added here once hardware tracking is integrated.

  return {
    bookingReference: booking.bookingReference,
    validationStatus: booking.checkedInAt ? 'VALIDATED' : 'PENDING',
    checkedInAt: booking.checkedInAt,
    event: showInfo?.event?.title,
    showTime: showInfo?.startTime,
    venue: showInfo?.venue?.name,
    hall: showInfo?.hall?.name
  };
};
