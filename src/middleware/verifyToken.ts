import {RequestHandler} from "express";
import jwt, {JwtPayload} from "jsonwebtoken";

interface DecodedToken extends JwtPayload {
  id: string;
  role: string;
}

export const verifyToken: RequestHandler = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];

    if (!token) {
      const error = new Error("No token provided");
      (error as any).status = 401;
      throw error;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as DecodedToken;

    req.user = decoded;
    next();
  } catch (err) {
    next(err); // Forward to global error handler
  }
};
