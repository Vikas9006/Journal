import { Request, Response } from "express";

import { loginService, registerUserService } from "../services/auth.service";

export const signupController = async (req: Request, res: Response) => {
  console.log('signupController welcomes you');
  try {
    const { email, username, password } = req.body;
    if (!email || !username || !password) {
      return res.status(400).json({
        message: "Email, userName and password are required"
      });
    }
    if (typeof email !== "string" ||
      typeof username !== "string" ||
      typeof password !== "string") {
      return res.status(400).json({
        message: "Invalid input types"
      });
    }
    const normalizedEmail = email.toLowerCase().trim();
    const normalizedUserName = username.trim();
    const data = await registerUserService(normalizedEmail, normalizedUserName, password);
    return res.status(201).json(data);
  } catch (error: any) {
    if (error.message === "User already exists") {
      return res.status(409).json({ message: error.message });
    }
    return res.status(500).json({ message: "Error occured", error });
  }
};

export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }
    if (typeof email !== "string" ||
      typeof password !== "string") {
      return res.status(400).json({
        message: "Invalid input types"
      });
    }
    const normalizedEmail = email.toLowerCase().trim();
    const data = await loginService(normalizedEmail, password);
    return res.status(201).json(data);
  } catch (error: any) {
    if (error.message === "Incorrect credentials") {
      return res.status(401).json({ message: error.message })
    }
    return res.status(500).json({ message: "Error occured", error });
  }
};
