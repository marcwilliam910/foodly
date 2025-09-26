import {ErrorRequestHandler} from "express";
import jwt from "jsonwebtoken";

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  console.error(err.stack);

  // JWT errors
  if (err instanceof jwt.TokenExpiredError) {
    return res.status(401).json({
      success: false,
      message: "Token expired.",
    });
  }

  if (err instanceof jwt.JsonWebTokenError) {
    return res.status(401).json({
      success: false,
      message: "Invalid token.",
    });
  }

  // Custom errors (with status code)
  if ((err as any).status) {
    return res.status((err as any).status).json({
      success: false,
      message: err.message,
    });
  }

  // Fallback
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};
