
import { Request, Response, NextFunction } from "express";
// import { IResponse } from "../controllers/productController";
import jwt, { Secret } from "jsonwebtoken";

// Extend Express Request interface to include id and role
declare global {
  namespace Express {
    interface Request {
      id?: string;
      role?: string;
    }
  }
}

export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const cookieHeader = req.headers.cookie;
    if (!cookieHeader) {
      return res.status(401).json({
        success: false,
        message: "Access Denied: No cookie found",
        data: null
      })
    }
    // parse coookie into key value pairs
    const cookies = cookieHeader.split(";").reduce((acc, cookie) => {
      const [key, value] = cookie.trim().split("=");

      if (key && value) {
        acc[key] = value;
      }
      return acc;
    }, {} as Record<string, string>);

    const token = cookies["token"];
    // const token = cookie?.split(';').find((c => c.trim().startsWith('token=')))?.split('=')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access Denied",
        data: null,
      });
    }


    const data = jwt.verify(token, process.env.JWT_SECRET as Secret) as { id: string, role: string };

    req.id = data.id;
    req.role = data.role;

    next();

  } catch (error: any) {
    // Handle specific JWT errors
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired, please login again",
        data: null,
      });
    }
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
        data: null,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Authentication error",
      data: null,
    });
  }
};
