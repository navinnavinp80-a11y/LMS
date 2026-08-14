import express from "express";
import { createInstructor, getAllInstructors, assignInstructor, updateInstructor, deleteInstructor, getDashboardStats } from "../controllers/adminController";
import { protect } from "../middlewares/authMiddleware";
import { adminOnly} from "../middlewares/roleMiddleware"

const router = express.Router();

router.use((req, res, next) => {
  console.log("Admin Route Hit:", req.method, req.originalUrl);
  next();
});

console.log("ADMIN ROUTES LOADED");

router.post("/create-instructor", protect, adminOnly, createInstructor);
router.get("/instructors", protect, adminOnly, getAllInstructors)
router.put("/assign-instructor/:courseId", protect, adminOnly, assignInstructor)
router.put("/update-instructor/:id", protect, adminOnly, updateInstructor)
router.delete("/delete-instructor/:id", protect, adminOnly, deleteInstructor)
router.get("/dashboard-stats",protect,adminOnly,getDashboardStats);

router.get("/test", (req, res) => {
  res.send("Admin Route Working");
});

export default router;

// import express from "express";

// const router = express.Router();

// router.get("/test", (req, res) => {
//   res.send("WORKING");
// });

// export default router;