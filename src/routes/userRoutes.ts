import { Router } from "express";
import { getMeController, postUserLoginController, getPublicUserController } from "../controllers/userController";
import { authenticateToken } from "../middleware/authMiddleware";

const router = Router();

router.post("/login", postUserLoginController);
router.get("/:id", getPublicUserController);
router.get("/me", authenticateToken, getMeController);


export default router;