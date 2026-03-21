import bcrypt from "bcrypt";
import { findUserByEmail } from "../db/queries/users.queries";
import { createUser } from "./user.services";
import { signupToken } from "../utils/jwt.utils";

export const registerUserService = async (email: string, username: string, password: string) => {
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new Error("User already exists");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await createUser(email, username, hashedPassword);
  const authToken = signupToken({ userId: newUser.id });
  return {
    authToken,
    user: {
      id: newUser.id,
      email: newUser.email,
      username: newUser.username,
    }
  }
};

export const loginService = async (email: string, password: string) => {
  const user = await findUserByEmail(email);
  const inCorrectCreds = 'Incorrect credentials';
  if (!user) {
    throw new Error(inCorrectCreds);
  }
  const isPasswordMatched = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordMatched) {
    throw new Error(inCorrectCreds);
  }
  const authToken = signupToken({ userId: user.id });
  return {
    authToken,
    user: {
      id: user.id,
      email: user.email,
      username: user.username,
    }
  };
};
