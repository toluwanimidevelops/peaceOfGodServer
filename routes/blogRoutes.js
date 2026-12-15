import {
  createBlog,
  deleteBlogByAdmin,
  getAllBlogsAdmin,
  getAllBlogsUser,
  getBlogByIdAdmin,
  getBlogByIdUser,
  updateBlogByIdAdmin,
} from "../controllers/blogControllers.js";
import { Auth } from "../middleware/authMiddleware.js";
import express from "express";
const router = express.Router();

router.get("/", getAllBlogsUser);
router.get("/:id", getBlogByIdUser);

// Admin routes

router.post("/", Auth, createBlog);
router.get("/admin", Auth, getAllBlogsAdmin);
router.get("/admin/:id", Auth, getBlogByIdAdmin);
router.put("/admin/:id", Auth, updateBlogByIdAdmin);
router.delete("/admin/:id", Auth, deleteBlogByAdmin);
export default router;
