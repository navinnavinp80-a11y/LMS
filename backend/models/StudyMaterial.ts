import mongoose, { Schema, Document } from "mongoose";

export interface IStudyMaterial extends Document {
  title: string;
  description: string;
  course: mongoose.Types.ObjectId;
  fileUrl: string;
  fileName: string;
  uploadedBy: mongoose.Types.ObjectId;
}

const studyMaterialSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    course: {
      type: Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    fileUrl: {
      type: String,
      required: true,
    },

    fileName: {
      type: String,
      required: true,
    },

    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IStudyMaterial>(
  "StudyMaterial",
  studyMaterialSchema
);