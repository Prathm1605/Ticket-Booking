export const render = (data) => {
  return {
    subject: `Payment Failed`,
    html: `<p>Your payment for booking <strong>${data.bookingReference}</strong> failed. Please try again.</p>`,
    text: `Your payment for booking ${data.bookingReference} failed. Please try again.`
  };
};
