import express from "express";
import { createInstructor } from "../controllers/adminController";
import { protect } from "../middlewares/authMiddleware";
import { adminOnly} from "../middlewares/roleMiddleware"

const router = express.Router();

router.post("/create-instructor", protect, adminOnly, createInstructor);

export default router;