import { Router } from "express";
import * as blogService from "./blog.services.js";

const router = Router();

router.post("/", blogService.createBlog);

router.patch("/:id", blogService.updateBlog);

router.delete("/:id", blogService.deleteBlog);

router.get("/", blogService.allBlogs);

export default router;
