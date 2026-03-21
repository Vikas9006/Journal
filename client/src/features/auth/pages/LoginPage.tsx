import { useNavigate } from "react-router-dom";

import LoginForm from "@/features/auth/components/LoginForm";

const LoginPage = () => {
  const navigate = useNavigate();
  const handleNavigateSignup = () => {
    navigate('/signup');
  }
  return (
    <div>
      <h1>Hello</h1>
      <LoginForm />
      <button onClick={handleNavigateSignup}>Signup instead</button>
    </div>
  );
};

export default LoginPage;
