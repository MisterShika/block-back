import { Request, Response } from "express";
import { loginUser, getMe } from "../services/userService";

export async function postUserLoginController(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    res.json(result);
  } catch (error) {
    res.status(401).json({ message: "Invalid credentials" });
  }
}

export async function getMeController(req: Request, res: Response) {
  try{
    const user = await getMe(req.user?.id || 0);
    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getPublicUserController(req: Request, res: Response) {

}