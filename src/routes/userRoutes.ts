import { Router } from "express";
import { 
    postUserRegisterController, 
    // getMeController, 
    // postUserLoginController, 
    // getPublicUserController 
} from "../controllers/userController";
import { authenticateToken } from "../middleware/authMiddleware";

const router = Router();

// router.post("/login", postUserLoginController);
router.post("/register", postUserRegisterController);
// router.get("/:id", getPublicUserController);
// router.get("/me", authenticateToken, getMeController);


export default router;