import { Router } from "express";
import { getMeController, userLoginController } from "../controllers/userController";
import { authenticateToken } from "../middleware/authMiddleware";

const router = Router();

router.post("/login", userLoginController);
router.get("/me", authenticateToken, getMeController);


export default router;