import type React from "react";
import { useNavigate } from 'react-router-dom';
import { useState, type ChangeEvent } from "react";

import { loginUser } from "@/features/auth/services/auth.service";
import type { SignupPayload } from "@/features/auth/types/auth.types";

const LoginForm = () => {
  const [formData, setFormData] = useState<SignupPayload>({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await loginUser(formData);
      navigate('/');
    } catch (error) {
      console.log('error', error);
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;
