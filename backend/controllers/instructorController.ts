import {Request, Response} from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";
import Course from "../models/Course";

export const createStudent = async (
    req: Request,
    res: Response,
 ) =>{
    try{
        const { name, email, password} = req.body;

        const studentExists = await User.findOne({ email });

        if (studentExists) {
            return res.status(400).json({
                message: "Student already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "student"
        })

        res.status(201).json({
            message: "Student created successfully",
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                role: student.role,
            },
            loginCredentials: {
                email,
                password,
            },
        }) 
        } catch (error: any) {
            res.status(500).json({
                message: error.message,
            })
    }
}

export const getAllStudents = async (
  req: Request,
  res: Response
) => {
  try {
    const students = await User.find({
      role: "student",
    }).select("-password");

    res.status(200).json(students);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateStudent = async (req: Request, res: Response) => {
    try{
        const {id } = req.params;
        const {name, email } = req.body;

        const student = await User.findById(id);

        if(!student || student.role !== "student") {
            return res.status(404).json({
                message: "Student not found",
            })
        }

        student.name = name || student.name;
        student.email = email || student.email;

        await student.save();

        res.status(200).json({
            message: "Student updated successfully",
            student,
        })
    } catch(error: any) {
        res.status(500).json({
            message: error.message
        })
    }
}


export const deleteStudent = async (req: Request, res:Response) =>{
    try{
        const {id} = req.params;

        const student = await User.findById(id);

        if(!student || student.role !== "student") {
            return res.status(404).json({
                message: "Student not found",
            })
        }

        await User.findByIdAndDelete(id);

        res.status(200).json({
            message: "student deleted successfully"
        })
    } catch (error: any) {
        res.status(500).json({
            message: error.message,
        })
    }
}

export const assignStudentToCourse = async (
  req: any,
  res: Response
) => {
  try {
    const { courseId } = req.params;
    const { studentId } = req.body;

    // Check student
    const student = await User.findById(studentId);

    if (!student || student.role !== "student") {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    // Check course
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    // IMPORTANT:
    // Trainer can assign students only to their own courses
    if (
      !course.instructor ||
      course.instructor.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You can assign students only to your own courses",
      });
    }

    // Check if already assigned
    const alreadyAssigned = course.students.some(
      (id: any) => id.toString() === studentId.toString()
    );

    if (alreadyAssigned) {
      return res.status(400).json({
        message: "Student is already assigned to this course",
      });
    }

    // Assign student
    course.students.push(student._id);
    await course.save();

    res.status(200).json({
      message: "Student assigned to course successfully",
      course,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};