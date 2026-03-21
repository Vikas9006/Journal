import { apiClient } from "@/api/apiClient";
import { type SignupPayload, type SignupResponse } from "@/features/auth/types/auth.types";

export const signupApi = (data: SignupPayload) => {
  return apiClient<SignupResponse, SignupPayload>({
    url: "auth/signup",
    method: "POST",
    data,
  });
};

export const loginApi = (data: SignupPayload) => {
  return apiClient<SignupResponse, SignupPayload>({
    url: "auth/login",
    method: "POST",
    data,
  });
};
