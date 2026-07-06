import { Request, Response } from "express";
import * as userService from "../services/userService";

export async function getUsers(req: Request, res: Response) {
    const users = await userService.getUsers();

    res.json(users);
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    const result = await userService.loginUser(email, password);
    res.json(result);
  } catch (error) {
    res.status(401).json({ message: "Invalid credentials" });
  }
}