import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes"
import courseRoutes from "./routes/courseRoutes"
import adminRoutes from "./routes/adminRoutes"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes)

app.use("/api/courses", courseRoutes)

app.use("/api/admin", adminRoutes)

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