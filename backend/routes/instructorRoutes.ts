import express from "express";

import {
  createStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
  assignStudentToCourse,
} from "../controllers/instructorController";

import { protect } from "../middlewares/authMiddleware";
import { instructorOnly } from "../middlewares/roleMiddleware";

console.log("Instructor Routes Loaded");

const router = express.Router();

router.post(
  "/create-student",
  protect,
  instructorOnly,
  createStudent
);

router.get(
  "/students",
  protect,
  instructorOnly,
  getAllStudents
);

router.put(
  "/students/:id",
  protect,
  instructorOnly,
  updateStudent
);

router.delete(
  "/students/:id",
  protect,
  instructorOnly,
  deleteStudent
);

// Assign student to course
router.post(
  "/courses/:courseId/assign-student",
  protect,
  instructorOnly,
  assignStudentToCourse
);

export default router;