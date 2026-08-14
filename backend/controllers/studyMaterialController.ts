import { Request, Response } from "express";
import StudyMaterial from "../models/StudyMaterial";
import Course from "../models/Course";


// Upload Study Material
export const uploadMaterial = async (req: any, res: Response) => {
  try {
    const { title, description, course } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a file",
      });
    }

    const material = await StudyMaterial.create({
      title,
      description,
      course,
      fileUrl: `/uploads/${req.file.filename}`,
      fileName: req.file.originalname,
      uploadedBy: req.user._id,
    });

    res.status(201).json({
      message: "Study material uploaded successfully",
      material,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
  
  const selectedCourse = await Course.findById(Course);

if (!selectedCourse) {
  return res.status(404).json({
    message: "Course not found",
  });
}

if (
  selectedCourse.instructor?.toString() !==
  req.user._id.toString()
) {
  return res.status(403).json({
    message: "You can upload materials only for your assigned courses",
  });
}
  
};

// Get All Materials
export const getAllMaterials = async (
  req: Request,
  res: Response
) => {
  try {
    const materials = await StudyMaterial.find()
      .populate("course", "title")
      .populate("uploadedBy", "name email");

    res.status(200).json(materials);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Materials by Course
export const getMaterialsByCourse = async (
  req: Request,
  res: Response
) => {
  try {
    const materials = await StudyMaterial.find({
      course: req.params.courseId,
    });

    res.status(200).json(materials);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Material
export const updateMaterial = async (
  req: any,
  res: Response
) => {
  try {
    const { title, description } = req.body;

    const material = await StudyMaterial.findById(req.params.id);

    if (!material) {
      return res.status(404).json({
        message: "Material not found",
      });
    }

    // ✅ Allow only the uploader to edit
    if (material.uploadedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You can edit only your own materials",
      });
    }

    material.title = title || material.title;
    material.description = description || material.description;

    await material.save();

    res.status(200).json({
      message: "Material updated successfully",
      material,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Material
export const deleteMaterial = async (
  req: any,
  res: Response
) => {
  try {
    const material = await StudyMaterial.findById(req.params.id);

    if (!material) {
      return res.status(404).json({
        message: "Material not found",
      });
    }

    // ✅ Allow only the uploader to delete
    if (material.uploadedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You can delete only your own materials",
      });
    }

    await StudyMaterial.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Material deleted successfully",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getMyMaterials = async (
  req: any,
  res: Response
) => {
  try {
    const materials = await StudyMaterial.find({
      uploadedBy: req.user._id,
    })
      .populate("course", "title")
      .sort({ createdAt: -1 });

    res.status(200).json(materials);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};