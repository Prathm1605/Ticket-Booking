export const mapDashboardOverview = (data) => {
  if (!data) return null;

  return {
    kpis: {
      totalRevenue: data.kpis?.totalRevenue || 0,
      totalBookings: data.kpis?.totalBookings || 0,
      publishedEvents: data.kpis?.publishedEvents || 0,
      averageOccupancy: data.kpis?.averageOccupancy || 0,
      revenueChange: data.kpis?.revenueChange || 0,
      bookingsChange: data.kpis?.bookingsChange || 0,
    },
    recentBookings: (data.recentBookings || []).map((booking) => ({
      id: booking.id,
      reference: booking.reference || booking.bookingReference,
      customerName: booking.customerName || `${booking.customer?.firstName || ''} ${booking.customer?.lastName || ''}`.trim() || 'Unknown',
      eventTitle: booking.eventTitle || booking.event?.title || 'Unknown Event',
      seats: booking.seats || booking.tickets?.length || 0,
      status: booking.status,
      amount: booking.amount || booking.totalAmount || 0,
      date: booking.createdAt || booking.date,
    })),
    topEvents: (data.topEvents || data.recentEvents || []).map((event) => ({
      id: event.id,
      title: event.title,
      posterUrl: event.posterUrl,
      venueName: event.venueName || event.venue?.name,
      bookingsCount: event.bookingsCount || event.totalBookings || 0,
      revenue: event.revenue || event.totalRevenue || 0,
      occupancy: event.occupancy || event.averageOccupancy || 0,
      status: event.status,
      nextShow: event.nextShow,
    })),
    // Fallback if the dashboard API also provides the chart data natively:
    revenueData: data.revenueData || null,
    bookingsData: data.bookingsData || null,
    occupancyData: data.occupancyData || null,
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
