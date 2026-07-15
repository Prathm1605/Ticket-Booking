export const mapAdminDashboard = (data) => {
  if (!data) return null;

  return {
    kpis: {
      totalRevenue: data.kpis?.totalRevenue ?? data.totalRevenue ?? 0,
      totalBookings: data.kpis?.totalBookings ?? data.totalBookings ?? 0,
      totalCustomers: data.kpis?.totalCustomers ?? data.totalCustomers ?? 0,
      totalOrganizers: data.kpis?.totalOrganizers ?? data.totalOrganizers ?? 0,
      totalEvents: data.kpis?.totalEvents ?? data.totalEvents ?? 0,
      ticketsValidated: data.kpis?.ticketsValidated ?? data.ticketsValidated ?? 0,
      revenueChange: data.kpis?.revenueChange ?? 0,
    },
    recentBookings: (data.recentBookings || []).map((booking) => ({
      id: booking.id,
      reference: booking.reference || booking.bookingReference,
      customerName: booking.customerName || `${booking.customer?.firstName || ''} ${booking.customer?.lastName || ''}`.trim() || 'Unknown',
      movieTitle: booking.movieTitle || booking.event?.title || booking.eventTitle || 'Unknown Movie',
      status: booking.status,
      amount: booking.amount || booking.totalAmount || 0,
      date: booking.createdAt || booking.date,
    })),
    recentEvents: (data.recentEvents || []).map((event) => ({
      id: event.id,
      title: event.title || event.movieTitle,
      posterUrl: event.posterUrl,
      organizerName: event.organizerName || event.organizer?.name || 'Unknown',
      venueName: event.venueName || event.venue?.name,
      status: event.status,
    })),
    recentUsers: (data.recentUsers || []).map((user) => ({
      id: user.id,
      name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.name || 'Unknown',
      email: user.email,
      role: user.role,
      status: user.status,
      joinedDate: user.createdAt || user.joinedDate,
    })),
    platformActivity: data.platformActivity || null,
    systemStatus: data.systemStatus || null,
    revenueData: data.revenueData || null,
    bookingsData: data.bookingsData || null,
    userDistributionData: data.userDistributionData || null,
    ticketValidationData: data.ticketValidationData || null,
  };
};

export const mapRevenueReport = (data) => {
  if (!data) return [];
  return (Array.isArray(data) ? data : data.data || []).map((item) => ({
    date: item.date,
    revenue: item.revenue || item.amount || 0,
  }));
};

export const mapBookingReport = (data) => {
  if (!data) return [];
  return (Array.isArray(data) ? data : data.data || []).map((item) => ({
    status: item.status || item.name,
    count: item.count || item.value || 0,
  }));
};
