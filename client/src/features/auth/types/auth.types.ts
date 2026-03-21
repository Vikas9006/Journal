export interface SignupPayload {
  email: string;
  username?: string;
  password: string;
}

export interface SignupResponse {
  authToken: string;
  user: {
    id: string;
    username?: string;
    email: string;
  };
}
