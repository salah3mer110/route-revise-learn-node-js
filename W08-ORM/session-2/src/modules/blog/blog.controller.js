import { Router } from "express";
import * as blogService from "./blog.services.js";

const router = Router();

router.post("/", blogService.createBlog);

router.patch("/:id", blogService.updateBlog);

export default router;
