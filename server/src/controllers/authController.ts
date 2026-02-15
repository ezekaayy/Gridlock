import { Request, Response } from "express";
import { IUser, User } from "../models/User";
import { SendError, sendSuccess } from "../utils/responseHelper";
import bcrypt from "bcrypt";
import jwt, { Secret } from "jsonwebtoken"


export const signup = async (req: Request, res: Response) => {
  const { name, email, phone, username, password, role } =
    req.body;

  try {
    if (!name || !email || !phone || !username || !password || !role) {
      return SendError(res, "Please fill all the fields", "MISSING_FIELDS", 400);
    }

    let user: IUser | null;

    user = await User.findOne({ email });

    if (user) {
      return SendError(res, "Please Login", "USER_EXISTS", 500);
    }

    const securePassword = await bcrypt.hash(password, 12);

    const newUser = await User.create({
      name,
      email,
      phone,
      username,
      password: securePassword,
      role,
    });

    const userResponse = newUser.toObject();
    delete (userResponse as any).password;

    return sendSuccess(res, userResponse, "Signup successful", 201);
  } catch (error: any) {
    return SendError(res, error, "INTERNAL_SERVER_ERROR", 500);
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password, username } = req.body;
  try {
    if ((!email && !username) || !password) {
      return SendError(res, "Please try with email or username", "MISSING_CREDENTIALS", 500);
    }
    let user: IUser | null;
    user = await User.findOne(email ? { email } : { username });

    if (!user) {
      return SendError(res, "No user found", "USER_NOT_FOUND", 400);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return SendError(res, "Invalid credentials", "INVALID_CREDENTIALS", 400);
    }


    const payload = {
      id: user._id,
      role: user.role
    }



    const token = jwt.sign(payload, process.env.JWT_SECRET as Secret, {
      expiresIn: "1h",
    })



    const { password: _, ...userResponse } = user;
    // res.cookie("token", token);
    res.cookie("token", token, {
      httpOnly: true, // this prevents Javascript access (XSS protection)
      secure: process.env.NODE_ENV === "production" || process.env.NODE_ENV === "staging",
      sameSite: "strict", // CSRF protrection
      maxAge: 3600000,
      path: "/"
    });


    return sendSuccess(res, userResponse, "welcome user", 200);

  } catch (error: any) {
    return SendError(res, error, "INTERNAL_SERVER_ERROR", 500);
  }
};

export const logout = async (req: Request, res: Response) => {
  try {

    res.clearCookie("token");
    return sendSuccess(res, null, "logout succesful", 200);


  } catch (error: any) {
    return SendError(res, error, "INTERNAL_SERVER_ERROR", 500);
  }
}
