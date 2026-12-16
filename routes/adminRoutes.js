import express from "express";
import { Login, verifyToken } from "../controllers/adminControlles.js";
import { Auth } from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/login", Login);
router.get("/verify-token", Auth, verifyToken);
export default router;
