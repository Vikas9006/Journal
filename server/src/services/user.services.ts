import { insertUser, findUserByEmail } from "../db/queries/users.queries";

export const getUserByEmail = async (email: string) => {
  return await findUserByEmail(email);
};

export const createUser = async (email: string, username: string, hashedPassword: string) => {
  return await insertUser(email, username, hashedPassword);
};
