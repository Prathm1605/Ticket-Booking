export const render = (data) => {
  return {
    subject: `Booking Cancelled: ${data.bookingReference}`,
    html: `<p>Your booking <strong>${data.bookingReference}</strong> has been cancelled.</p>`,
    text: `Your booking ${data.bookingReference} has been cancelled.`
  };
};
