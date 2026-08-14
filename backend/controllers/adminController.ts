import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";
import Course from "../models/Course";

export const createInstructor = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "Instructor already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const instructor = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "instructor",
    });

    res.status(201).json({
      message: "Instructor created successfully",
      instructor: {
        id: instructor._id,
        name: instructor.name,
        email: instructor.email,
        role: instructor.role,
      },
      loginCredentials: {
        email,
        password,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Failed to create instructor",
      error: error.message,
    });
  }
};

export const getAllInstructors = async(req: Request, res: Response) =>{
  try{
    const instructors = await User.find({ role: "instructor"}).select(
      "-password"
    );

    res.status(200).json(instructors);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    })
  }
}

export const assignInstructor = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;
    const { instructorId } = req.body;

    const instructor = await User.findById(instructorId);

    if (!instructor || instructor.role !== "instructor") {
      return res.status(404).json({
        message: "Instructor not found",
      });
    }

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    course.instructor = instructor._id;
    await course.save();

    res.status(200).json({
      message: "Instructor assigned successfully",
      course,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateInstructor = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const instructor = await User.findById(id);

    if (!instructor) {
      return res.status(404).json({
        message: "Instructor not found",
      });
    }

    instructor.name = name || instructor.name;
    instructor.email = email || instructor.email;

    await instructor.save();

    res.status(200).json({
      message: "Instructor updated successfully",
      instructor,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteInstructor = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const instructor = await User.findById(id);

    if (!instructor) {
      return res.status(404).json({
        message: "Instructor not found",
      });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
      message: "Instructor deleted successfully",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const totalTrainers = await User.countDocuments({
      role: "instructor",
    });

    const totalStudents = await User.countDocuments({
      role: "student",
    });

    const totalCourses = await Course.countDocuments();

    const assignedCourses = await Course.countDocuments({
      instructor: { $ne: null },
    });

    res.status(200).json({
      totalTrainers,
      totalStudents,
      totalCourses,
      assignedCourses,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};