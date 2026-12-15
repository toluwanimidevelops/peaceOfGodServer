import express from "express";
import {
  GetAllTestimony,
  postTestimony,
} from "../controllers/testimonyControllers.js";
import { Auth } from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/", postTestimony);
router.get("/", Auth, GetAllTestimony);
export default router;
