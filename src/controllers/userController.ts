import { Request, Response } from "express";
// import { loginUser, getMe, registerUser } from "../services/userService";
import { registerUser } from "../services/userService";

// export async function postUserLoginController(req: Request, res: Response) {
//   try {
//     const { email, password } = req.body;
//     const lowEmail=email?.toLowerCase();
//     const result = await loginUser(lowEmail, password);
//     res.json(result);
//   } catch (error) {
//     res.status(401).json({ message: "Invalid credentials" });
//   }
// }

// export async function getMeController(req: Request, res: Response) {
//   try{
//     const user = await getMe(req.user?.id || 0);
//     if (!user) {
//       return res.status(401).json({ message: "Unauthorized" });
//     }
//     res.json(user);
//   } catch (error) {
//     res.status(500).json({ message: "Internal server error" });
//   }
// }

// export async function getPublicUserController(req: Request, res: Response) {

// }

export async function postUserRegisterController(req: Request, res: Response) {
  try {
    const { username, email, password } = req.body;
    const user = await registerUser(username, email, password);
    res.status(201).json(user);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Registration failed";
    res.status(400).json({ message });
  }
}