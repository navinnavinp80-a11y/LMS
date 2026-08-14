import express from "express";
import {
  uploadMaterial,
  getAllMaterials,
  getMaterialsByCourse,
  updateMaterial,
  deleteMaterial,
  getMyMaterials
} from "../controllers/studyMaterialController";

import upload from "../middlewares/uploadMiddleware";
import { protect } from "../middlewares/authMiddleware";
import { instructorOnly } from "../middlewares/roleMiddleware";

const router = express.Router();

// Upload Study Material
router.post(
  "/upload",
  protect,
  instructorOnly,
  upload.single("file"),
  uploadMaterial
);

// Get My Materials (for Instructor)
router.get(
  "/my-materials",
  protect,
  instructorOnly,
  getMyMaterials
);

// Get All Materials
router.get(
  "/",
  protect,
  getAllMaterials
);

// Get Materials by Course
router.get(
  "/course/:courseId",
  protect,
  getMaterialsByCourse
);

// Update Material
router.put(
  "/:id",
  protect,
  instructorOnly,
  updateMaterial
);

// Delete Material
router.delete(
  "/:id",
  protect,
  instructorOnly,
  deleteMaterial
);

export default router;