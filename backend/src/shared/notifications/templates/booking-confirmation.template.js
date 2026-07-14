export const render = (data) => {
  return {
    subject: `Booking Confirmed: ${data.bookingReference}`,
    html: `<p>Your booking <strong>${data.bookingReference}</strong> is confirmed!</p><p>Total Amount: $${data.totalAmount}</p>`,
    text: `Your booking ${data.bookingReference} is confirmed! Total Amount: $${data.totalAmount}`
  };
};
