import express from "express";
import {
  createCourse,
  getCourses,
} from "../controllers/courseController";

import { protect } from "../middlewares/authMiddleware";

const router = express.Router();

router.post("/", protect, createCourse);
router.get("/", protect, getCourses);

export default router;