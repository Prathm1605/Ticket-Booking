import React, { useState } from 'react';
import { AuthFormContainer } from '../../auth/components/AuthFormContainer';
import { RegisterForm } from '../components/RegisterForm';
import { VerificationPending } from '../components/VerificationPending';

const RegisterPage = () => {
  const [registeredEmail, setRegisteredEmail] = useState(null);

  if (registeredEmail) {
    return (
      <AuthFormContainer 
        title="Check Your Inbox" 
      >
        <VerificationPending email={registeredEmail} />
      </AuthFormContainer>
    );
  }

  return (
    <AuthFormContainer 
      title="Create an Account" 
      description="Join us to discover and book the best events in town."
    >
      <RegisterForm onSuccess={(email) => setRegisteredEmail(email)} />
    </AuthFormContainer>
  );
};

export default RegisterPage;
