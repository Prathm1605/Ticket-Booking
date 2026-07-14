export const render = (data) => {
  return {
    subject: `Password Reset Request`,
    html: `<p>We received a request to reset your password. Click here to set a new password: <a href="${data.resetLink}">Reset Password</a></p><p>If you did not request this, please ignore this email.</p>`,
    text: `We received a request to reset your password. Click here to set a new password: ${data.resetLink}. If you did not request this, please ignore this email.`
  };
};
