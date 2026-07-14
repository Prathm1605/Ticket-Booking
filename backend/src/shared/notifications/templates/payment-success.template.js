export const render = (data) => {
  return {
    subject: `Payment Successful`,
    html: `<p>Your payment of $${data.amount} for booking <strong>${data.bookingReference}</strong> was successful.</p>`,
    text: `Your payment of $${data.amount} for booking ${data.bookingReference} was successful.`
  };
};
