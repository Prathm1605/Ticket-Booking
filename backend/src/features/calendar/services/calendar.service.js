import * as calendarRepo from '../repositories/calendar.repository.js';
import AppError from '../../../utils/AppError.js';
import { ERROR_CODES } from '../../../constants/error.constants.js';
import logger from '../../../config/logger.config.js';
import { URL } from 'url';

/**
 * Format a Date object to Google Calendar UTC string format (YYYYMMDDTHHmmssZ)
 */
const formatGoogleDate = (date) => {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
};

/**
 * Format a Date object to RFC-5545 UTC string format (YYYYMMDDTHHmmssZ)
 */
const formatICSDate = (date) => {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
};

/**
 * Escapes characters for RFC-5545
 */
const escapeICS = (str) => {
  if (!str) return '';
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
};

const buildEventData = (booking) => {
  const { show, bookingSeats, bookingReference } = booking;
  const { event, venue, hall } = show;

  const seatsList = bookingSeats.map(bs => {
    return `${bs.showSeat.seat.row}${bs.showSeat.seat.number}`;
  }).join(', ');

  const title = event.title;
  const description = `Booking Reference: ${bookingReference}\nVenue: ${venue.name}\nHall: ${hall.name}\nSeats: ${seatsList}`;
  const location = `${venue.name}, ${venue.address}, ${venue.city}, ${venue.state} ${venue.zipCode}`;

  return {
    title,
    description,
    location,
    startTime: show.startTime,
    endTime: show.endTime,
    bookingReference
  };
};

export const generateGoogleCalendarLink = async (bookingId, userId) => {
  await calendarRepo.validateConfirmedBooking(bookingId, userId);
  const booking = await calendarRepo.buildCalendarContext(bookingId, userId);
  
  if (!booking) {
    throw new AppError('Failed to generate calendar data', 500, ERROR_CODES.CALENDAR_GENERATION_FAILED);
  }

  const { title, description, location, startTime, endTime } = buildEventData(booking);

  const startStr = formatGoogleDate(new Date(startTime));
  const endStr = formatGoogleDate(new Date(endTime));

  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.append('action', 'TEMPLATE');
  url.searchParams.append('text', title);
  url.searchParams.append('dates', `${startStr}/${endStr}`);
  url.searchParams.append('details', description);
  url.searchParams.append('location', location);

  logger.info(`[CALENDAR_LINK_GENERATED] Generated Google Calendar URL for booking ${bookingId}`);

  return url.toString();
};

export const generateICSFile = async (bookingId, userId) => {
  await calendarRepo.validateConfirmedBooking(bookingId, userId);
  const booking = await calendarRepo.buildCalendarContext(bookingId, userId);

  if (!booking) {
    throw new AppError('Failed to generate ICS file', 500, ERROR_CODES.CALENDAR_GENERATION_FAILED);
  }

  const { title, description, location, startTime, endTime, bookingReference } = buildEventData(booking);

  const dtStart = formatICSDate(new Date(startTime));
  const dtEnd = formatICSDate(new Date(endTime));
  const dtStamp = formatICSDate(new Date()); // Required by RFC-5545
  const uid = `booking-${bookingId}@ticketbooking.local`;

  // Build RFC-5545 string
  const icsString = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TicketBooking//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeICS(title)}`,
    `DESCRIPTION:${escapeICS(description)}`,
    `LOCATION:${escapeICS(location)}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n'); // RFC-5545 requires CRLF line endings

  logger.info(`[ICS_FILE_GENERATED] Generated ICS file for booking ${bookingId}`);

  return {
    icsString,
    filename: `ticket-${bookingReference}.ics`
  };
};
