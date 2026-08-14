import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes"
import courseRoutes from "./routes/courseRoutes"
import adminRoutes from "./routes/adminRoutes"
// console.log(adminRoutes);
import instructorRoutes from "./routes/instructorRoutes"
import studyMaterialRoutes from "./routes/studyMaterialRoutes";
import path from "path";

dotenv.config();

const app = express();

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

console.log("SERVER FILE LOADED");

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/instructor", instructorRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/materials", studyMaterialRoutes);


app.get("/", (req, res) => {
  res.send("LMS Backend Server is Running!");
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log("MongoDB Connected Successfully");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Database Connection Error:", err);
  });