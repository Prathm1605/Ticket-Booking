export const render = (data) => {
  return {
    subject: `${data.name}, Verify your TicketBooking Account`,
    html: `<p>Hi ${data.name},</p><p>Please click the link to verify your email address: <a href="${data.verificationLink}">Verify Email</a></p>`,
    text: `Please click the link to verify your email address: ${data.verificationLink}`
  };
};
