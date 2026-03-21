import { eq } from "drizzle-orm";

import { db } from "../index";
import { users } from "../schema/users.schema";

export const findUserByEmail = async (email: string) => {
  const result = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  return result[0] ?? null;
};

export const insertUser = async (email: string, username: string, hashedPassword: string) => {
  const [user] = await db
    .insert(users)
    .values({ email, username, passwordHash: hashedPassword })
    .returning();
  if (!user) {
    throw new Error("Failed to create error");
  }
  return user;
};
