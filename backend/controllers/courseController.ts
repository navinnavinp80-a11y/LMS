import { Response } from "express";
import Course from "../models/Course";
import { AuthRequest } from "../middlewares/authMiddleware";

export const createCourse = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { title, description, thumbnail, price, category } = req.body;

    const course = await Course.create({
      title,
      description,
      thumbnail,
      price,
      category,
      instructor: req.user._id,
    });

    res.status(201).json(course);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getCourses = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const courses = await Course.find().populate(
      "instructor",
      "name email"
    );

    res.status(200).json(courses);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};