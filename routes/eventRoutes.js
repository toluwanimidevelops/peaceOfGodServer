import express from "express";
import { Auth } from "../middleware/authMiddleware.js";
import {
  createEvent,
  deleteEventByIdAdmin,
  getAllEventsAdmin,
  getEventByIdAdmin,
  getEventByIdUser,
  getEventsUser,
  updateEventByIdAdmin,
} from "../controllers/eventControllers.js";
const router = express.Router();

router.post("/", Auth, createEvent);
router.get("/", getEventsUser);
router.get("/:id", getEventByIdUser);
router.get("/admin", Auth, getAllEventsAdmin);
router.get("/admin/:id", Auth, getEventByIdAdmin);
router.put("/admin/:id", Auth, updateEventByIdAdmin);
router.delete("/admin/:id", Auth, deleteEventByIdAdmin);
export default router;
