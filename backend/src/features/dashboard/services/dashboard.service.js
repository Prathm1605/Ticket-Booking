import * as repo from '../repositories/dashboard.repository.js';
import { logAuditAction } from '../../../shared/services/audit.service.js';

// --- DASHBOARD SERVICES ---

export const getAdminDashboard = async (userId) => {
  const [
    customers, organizers, events, shows,
    venues, halls,
    confirmedBookings, cancelledBookings,
    totalRevenue,
    validatedTickets,
    recentBookings
  ] = await Promise.all([
    repo.countUsersByRole('CUSTOMER'),
    repo.countUsersByRole('ORGANIZER'),
    repo.countEvents(),
    repo.countShows(),
    repo.countVenues(),
    repo.countHalls(),
    repo.countBookingsByStatus('BOOKING_CONFIRMED'),
    repo.countBookingsByStatus('CANCELLED'),
    repo.aggregateRevenue(),
    repo.countTicketsValidated(),
    repo.getRecentBookings(5)
  ]);

  await logAuditAction({
    userId,
    action: 'ADMIN_DASHBOARD_VIEWED',
    entityType: 'Dashboard',
    entityId: 'ADMIN'
  });

  return {
    overview: { customers, organizers, events, shows, venues, halls },
    bookings: { confirmed: confirmedBookings, cancelled: cancelledBookings },
    revenue: { total: totalRevenue },
    tickets: { validated: validatedTickets },
    recentBookings
  };
};

export const getOrganizerDashboard = async (userId) => {
  const [
    totalEvents, publishedEvents, draftEvents, archivedEvents,
    totalShows, upcomingShows,
    confirmedBookings, cancelledBookings,
    totalRevenue,
    generatedSeats, bookedSeats
  ] = await Promise.all([
    repo.countEvents(userId),
    repo.countEvents(userId, 'PUBLISHED'),
    repo.countEvents(userId, 'DRAFT'),
    repo.countEvents(userId, 'ARCHIVED'),
    repo.countShows(userId),
    repo.countShows(userId, true), // upcoming
    repo.countBookingsByStatus('BOOKING_CONFIRMED', userId),
    repo.countBookingsByStatus('CANCELLED', userId),
    repo.aggregateRevenue(userId),
    repo.countGeneratedShowSeats(userId),
    repo.countBookedShowSeats(userId)
  ]);

  const occupancyRate = generatedSeats > 0 ? (bookedSeats / generatedSeats) * 100 : 0;

  await logAuditAction({
    userId,
    action: 'ORGANIZER_DASHBOARD_VIEWED',
    entityType: 'Dashboard',
    entityId: 'ORGANIZER'
  });

  return {
    events: { total: totalEvents, published: publishedEvents, draft: draftEvents, archived: archivedEvents },
    shows: { total: totalShows, upcoming: upcomingShows },
    bookings: { confirmed: confirmedBookings, cancelled: cancelledBookings },
    performance: { revenue: totalRevenue, ticketsSold: bookedSeats, occupancyRate: Number(occupancyRate.toFixed(2)) }
  };
};

// --- REPORTING SERVICES ---

const applyDefaultDates = (filters) => {
  const updatedFilters = { ...filters };
  if (!updatedFilters.fromDate || !updatedFilters.toDate) {
    const now = new Date();
    updatedFilters.fromDate = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    updatedFilters.toDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999).toISOString();
  }
  return updatedFilters;
};

export const getRevenueReport = async (userId, role, filters) => {
  // TODO: Implement CSV/Excel/PDF Export generation here
  const finalFilters = applyDefaultDates(filters);
  const organizerId = role === 'ORGANIZER' ? userId : null;

  const { items, total } = await repo.getRevenueReport(finalFilters, organizerId);

  await logAuditAction({ userId, action: 'REPORT_GENERATED', entityType: 'Report', entityId: 'REVENUE' });

  return {
    data: items.map(b => ({
      bookingId: b.id,
      bookingReference: b.bookingReference,
      amount: Number(b.totalAmount),
      date: b.createdAt,
      customerName: b.user.name,
      ticketsSold: b._count.bookingSeats
    })),
    meta: {
      total,
      page: finalFilters.page,
      limit: finalFilters.limit,
      totalPages: Math.ceil(total / finalFilters.limit)
    }
  };
};

export const getBookingReport = async (userId, role, filters) => {
  // TODO: Implement CSV/Excel/PDF Export generation here
  const finalFilters = applyDefaultDates(filters);
  const organizerId = role === 'ORGANIZER' ? userId : null;

  const { items, total } = await repo.getBookingReport(finalFilters, organizerId);

  await logAuditAction({ userId, action: 'REPORT_GENERATED', entityType: 'Report', entityId: 'BOOKING' });

  return {
    data: items.map(b => ({
      bookingId: b.id,
      bookingReference: b.bookingReference,
      customerName: b.user.name,
      amount: Number(b.totalAmount),
      status: b.status,
      date: b.createdAt,
      ticketsCount: b._count.bookingSeats
    })),
    meta: {
      total,
      page: finalFilters.page,
      limit: finalFilters.limit,
      totalPages: Math.ceil(total / finalFilters.limit)
    }
  };
};

export const getEventReport = async (userId, role, filters) => {
  // TODO: Implement CSV/Excel/PDF Export generation here
  const organizerId = role === 'ORGANIZER' ? userId : null;

  const { items, total } = await repo.getEventReport(filters, organizerId);

  await logAuditAction({ userId, action: 'REPORT_GENERATED', entityType: 'Report', entityId: 'EVENT' });

  return {
    data: items.map(event => {
      let ticketsSold = 0;
      let generatedSeats = 0;
      let revenue = 0;
      // To prevent duplicate summing of booking amounts (since an event can have many bookings),
      // we aggregate unique bookings in memory.
      const uniqueBookings = new Map();

      event.shows.forEach(show => {
        generatedSeats += show.showSeats.length;
        show.bookingSeats.forEach(bs => {
          ticketsSold++;
          if (!uniqueBookings.has(bs.bookingId)) {
            uniqueBookings.set(bs.bookingId, Number(bs.booking.totalAmount));
          }
        });
      });

      for (const amount of uniqueBookings.values()) {
        revenue += amount;
      }

      const occupancyRate = generatedSeats > 0 ? (ticketsSold / generatedSeats) * 100 : 0;

      return {
        eventId: event.id,
        title: event.title,
        status: event.status,
        showsCount: event.shows.length,
        ticketsSold,
        revenue,
        occupancyRate: Number(occupancyRate.toFixed(2))
      };
    }),
    meta: {
      total,
      page: filters.page,
      limit: filters.limit,
      totalPages: Math.ceil(total / filters.limit)
    }
  };
};

export const getShowReport = async (userId, role, filters) => {
  // TODO: Implement CSV/Excel/PDF Export generation here
  const organizerId = role === 'ORGANIZER' ? userId : null;

  const { items, total } = await repo.getShowReport(filters, organizerId);

  await logAuditAction({ userId, action: 'REPORT_GENERATED', entityType: 'Report', entityId: 'SHOW' });

  return {
    data: items.map(show => {
      const generatedSeats = show._count.showSeats;
      const bookedSeats = show.showSeats.length;
      const occupancyRate = generatedSeats > 0 ? (bookedSeats / generatedSeats) * 100 : 0;

      return {
        showId: show.id,
        eventTitle: show.event.title,
        venueName: show.venue.name,
        hallName: show.hall.name,
        startTime: show.startTime,
        status: show.status,
        generatedSeats,
        bookedSeats,
        occupancyRate: Number(occupancyRate.toFixed(2))
      };
    }),
    meta: {
      total,
      page: filters.page,
      limit: filters.limit,
      totalPages: Math.ceil(total / filters.limit)
    }
  };
};
