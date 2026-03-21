import { loginApi, signupApi } from "@/features/auth/api/auth.api";
import { type SignupPayload, type SignupResponse } from "@/features/auth/types/auth.types";

export const signupUser = async (data: SignupPayload): Promise<SignupResponse> => {
  const res = await signupApi(data);
  localStorage.setItem("authToken", res.authToken);
  return res;
};

export const loginUser = async (data: SignupPayload): Promise<SignupResponse> => {
  const res = await loginApi(data);
  localStorage.setItem("authToken", res.authToken);
  return res;
};
