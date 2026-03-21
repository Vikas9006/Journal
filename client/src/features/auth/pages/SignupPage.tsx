import React from "react";

import SignupForm from "@/features/auth/components/SignupForm";
import { useNavigate } from "react-router-dom";

const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const handleNavigateLogin = () => {
    navigate('/login');
  };
  return (
    <div>
      <h1>Create Account</h1>
      <SignupForm />
      <button onClick={handleNavigateLogin}>Login instead</button>
    </div>
  );
};

export default SignupPage;
