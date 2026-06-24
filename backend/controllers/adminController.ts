import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";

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