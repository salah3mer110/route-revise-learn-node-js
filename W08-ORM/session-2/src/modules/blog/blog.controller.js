import { Router } from "express";
import * as blogService from "./blog.services.js";

const router = Router();

router.post("/", blogService.createBlog);

export default router;
