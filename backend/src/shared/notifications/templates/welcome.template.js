export const render = (data) => {
  return {
    subject: `Welcome ${data.name}! Activate your Account`,
    html: `<p>Welcome <strong>${data.name}</strong>!</p><p>Please activate your account.</p>`,
    text: `Welcome ${data.name}! Please activate your account.`
  };
};
