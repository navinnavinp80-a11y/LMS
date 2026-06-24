import { Response, NextFunction } from "express";
import { AuthRequest } from "./authMiddleware";

export const adminOnly = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({
      message: "Access denied. Admin only.",
    });
  }
};

export const instructorOnly = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (req.user && req.user.role === "instructor") {
    next();
  } else {
    res.status(403).json({
      message: "Access denied. Instructor only.",
    });
  }
};