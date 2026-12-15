import express from "express";
import {
  GetAllCommunity,
  JoinCommunity,
} from "../controllers/communityControllers.js";
import { Auth } from "../middleware/authMiddleware.js";
const router = express.Router();
router.push("/", JoinCommunity);
router.get("/", Auth, GetAllCommunity);
export default router;
