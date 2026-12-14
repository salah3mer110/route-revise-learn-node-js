import { Router } from "express";
import * as authService from "./auth.services.js";

const router = Router();

router.post("/register", authService.register);
router.post("/login", authService.login);

export default router;
