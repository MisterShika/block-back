import { Router } from "express";
import { getUsers } from "../controllers/userController";
import { loginUser } from "../services/userService";

const router = Router();

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    res.json(result);
  } catch (error) {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

export default router;