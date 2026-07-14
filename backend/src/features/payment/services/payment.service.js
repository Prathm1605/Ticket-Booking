import crypto from 'crypto';
import prisma from '../../../config/db.config.js';
import * as paymentRepo from '../repositories/payment.repository.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';
import { logAuditAction } from '../../../shared/services/audit.service.js';
import { NotificationType } from '../../../shared/notifications/notification.constants.js';
import { sendNotification } from '../../../shared/notifications/notification.service.js';

const generateMockPaymentReference = () => {
  return 'txn_' + crypto.randomBytes(12).toString('hex');
};

const generateQrToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

export const initiatePayment = async (userId, bookingId) => {
  // 1. Fetch pending booking
  const booking = await paymentRepo.findPendingBooking(bookingId, userId);
  
  if (!booking) {
    throw new AppError('Booking not found or not in PENDING state', 400, ERROR_CODES.INVALID_BOOKING_STATE);
  }

  // 2. Check if a payment already exists and is successful
  const existingPayment = await paymentRepo.findPaymentByBooking(bookingId);
  if (existingPayment && existingPayment.status === 'SUCCESS') {
    throw new AppError('Payment already completed for this booking', 409, ERROR_CODES.PAYMENT_ALREADY_COMPLETED);
  }

  // 3. Generate mock payload
  const mockTransactionId = generateMockPaymentReference();

  await logAuditAction({
    userId,
    action: 'PAYMENT_INITIATED',
    entityType: 'Booking',
    entityId: bookingId,
    details: { provider: 'MOCK', amount: booking.totalAmount }
  });

  return {
    paymentReference: mockTransactionId,
    payableAmount: booking.totalAmount,
    currency: 'USD',
    provider: 'MOCK'
  };
};

export const verifyMockPayment = async (userId, bookingId, paymentPayload) => {
  const { amount, status, providerTransactionId } = paymentPayload;

  // 1. Fetch booking (this verifies ownership as well)
  const booking = await paymentRepo.findPendingBooking(bookingId, userId);
  if (!booking) {
    // Let's check if it's already confirmed to throw a specific error
    const alreadyConfirmed = await prisma.booking.findFirst({
      where: { id: bookingId, userId, status: 'BOOKING_CONFIRMED' }
    });

    if (alreadyConfirmed) {
      throw new AppError('Booking is already processed and confirmed', 409, ERROR_CODES.BOOKING_ALREADY_PROCESSED);
    }
    throw new AppError('Booking not found or invalid state', 400, ERROR_CODES.INVALID_BOOKING_STATE);
  }

  // 2. Verify Exact Amount
  if (Number(booking.totalAmount) !== Number(amount)) {
    throw new AppError('Payment amount does not match the booking total', 400, ERROR_CODES.PAYMENT_AMOUNT_MISMATCH);
  }

  // 3. Verify Payment Status
  if (status !== 'SUCCESS') {
    // Log failure but we don't necessarily need a transaction for just a failed payment record, though it's cleaner to keep it unified
    await prisma.payment.create({
      data: {
        bookingId,
        provider: 'MOCK',
        providerTransactionId,
        amount,
        status: 'FAILED'
      }
    });

    // Trigger notification (swallows error to not fail the flow)
    sendNotification(NotificationType.PAYMENT_FAILED, ['EMAIL', 'SMS'], {
      email: booking.user.email,
      phone: booking.user.phoneNumber,
      bookingReference: booking.bookingReference
    }, `payment_failed_${bookingId}`).catch(err => console.error('Notification Error:', err));

    throw new AppError('Payment verification failed. The transaction was unsuccessful.', 400, ERROR_CODES.PAYMENT_VERIFICATION_FAILED);
  }

  // 4. Generate QR Token
  const qrToken = generateQrToken();

  // 5. Execute interactive transaction for successful payment
  let paymentResult;
  try {
    paymentResult = await prisma.$transaction(async (tx) => {
      // Create Payment
      const payment = await paymentRepo.createPayment(tx, {
        bookingId,
        provider: 'MOCK',
        providerTransactionId,
        amount,
        status: 'SUCCESS'
      });

      // Update Booking
      await paymentRepo.updateBookingConfirmation(tx, bookingId, {
        status: 'BOOKING_CONFIRMED',
        qrToken,
        confirmedAt: new Date()
      });

      return payment;
    });
  } catch (error) {
    console.error('Payment Confirmation Transaction Error:', error);
    throw new AppError('Failed to process payment confirmation natively', 500, ERROR_CODES.INTERNAL_SERVER_ERROR);
  }

  await logAuditAction({
    userId,
    action: 'PAYMENT_SUCCESS',
    entityType: 'Booking',
    entityId: bookingId,
    details: { paymentId: paymentResult.id, providerTransactionId }
  });

  // Trigger Email/SMS Notifications for Payment Success and Booking Confirmation
  sendNotification(NotificationType.PAYMENT_SUCCESS, ['EMAIL'], {
    email: booking.user.email,
    bookingReference: booking.bookingReference,
    amount: amount
  }, `payment_success_${bookingId}`).catch(err => console.error('Notification Error:', err));

  sendNotification(NotificationType.BOOKING_CONFIRMED, ['EMAIL', 'SMS'], {
    email: booking.user.email,
    phone: booking.user.phoneNumber,
    bookingReference: booking.bookingReference,
    totalAmount: amount
  }, `booking_confirmed_${bookingId}`).catch(err => console.error('Notification Error:', err));

  sendNotification(NotificationType.TICKET_READY, ['EMAIL', 'SMS'], {
    email: booking.user.email,
    phone: booking.user.phoneNumber,
    bookingReference: booking.bookingReference
  }, `ticket_ready_${bookingId}`).catch(err => console.error('Notification Error:', err));

  return {
    bookingId,
    status: 'BOOKING_CONFIRMED',
    message: 'Payment verified and booking successfully confirmed.'
  };
};

export const getBookingConfirmation = async (userId, bookingId) => {
  const booking = await paymentRepo.getBookingConfirmationDetails(bookingId, userId);

  if (!booking) {
    throw new AppError('Confirmed booking not found', 404, ERROR_CODES.NOT_FOUND);
  }

  return {
    bookingId: booking.id,
    bookingReference: booking.bookingReference,
    paymentStatus: booking.payments[0]?.status || 'SUCCESS',
    bookingStatus: booking.status,
    qrToken: booking.qrToken,
    totalAmount: booking.totalAmount,
    confirmedAt: booking.confirmedAt,
    bookedSeats: booking.bookingSeats.map(bs => ({
      showSeatId: bs.showSeatId,
      rowIdentifier: bs.showSeat.seat.rowIdentifier,
      seatNumber: bs.showSeat.seat.seatNumber
    })),
    event: {
      title: booking.bookingSeats[0]?.showSeat.show.event.title
    },
    show: {
      startTime: booking.bookingSeats[0]?.showSeat.show.startTime
    },
    venue: {
      name: booking.bookingSeats[0]?.showSeat.show.venue.name
    },
    hall: {
      name: booking.bookingSeats[0]?.showSeat.show.hall.name
    }
  };
};
