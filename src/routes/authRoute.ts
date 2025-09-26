import {Router} from "express";
import {createUser, login} from "../controllers/authController";

const router = Router();

router.post("/login", login);
router.post("/register", createUser);

export default router;
