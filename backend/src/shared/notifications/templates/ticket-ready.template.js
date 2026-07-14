export const render = (data) => {
  return {
    subject: `Your Tickets are Ready: ${data.bookingReference}`,
    html: `<p>Your tickets for booking <strong>${data.bookingReference}</strong> have been generated.</p><p>Please find your QR codes in your account.</p>`,
    text: `Your tickets for booking ${data.bookingReference} have been generated. Please find your QR codes in your account.`
  };
};
