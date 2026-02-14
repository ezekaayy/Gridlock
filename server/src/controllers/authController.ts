import { Request, Response } from "express";
import { IResponse } from "./productController";
import { IUser, User } from "../models/User";
import bcrypt from "bcrypt";
import jwt, { Secret } from "jsonwebtoken"


export const signup = async (req: Request, res: Response) => {
  const { name, email, phone, username, password, productAdded, role } =
    req.body;

  try {
    if (!name || !email || !phone || !username || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Please fill all the fields",
        data: null,
      } as IResponse);
    }

    let user: IUser | null;

    user = await User.findOne({ email });

    if (user) {
      return res
        .status(500)
        .json({ success: false, message: "Please Login" } as IResponse);
    }

    const securePassword = await bcrypt.hash(password, 15);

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

    return res.status(201).json({
      success: true,
      message: "Signup successful",
      data: userResponse,
    } as IResponse);
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
      data: null,
    } as IResponse);
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password, username } = req.body;
  try {
    if ((!email && !username) || !password) {
      return res.status(500).json({
        success: false,
        message: "Please try with email or username",
        data: null,
      } as IResponse);
    }
    let user: IUser | null;
    user = await User.findOne(email ? { email } : { username });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "No user found",
        data: null,
      } as IResponse);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
        data: null,
      } as IResponse);
    }


    const payload = {
      id : user._id,
      role: user.role
    }



    const token = jwt.sign(payload, process.env.JWT_SECRET as Secret,{
      expiresIn: "1h",   
    })



    const { password: _, ...userResponse } = user;
    return res.status(200).cookie("token", token).json({
      success: true,
      message: "welcome user",
      data: userResponse,
    } as IResponse);

  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      data: null,
    } as IResponse);
  }
};

export const logout = async(req: Request, res: Response) => {
  try {
    
    return res.status(200).clearCookie("token").json({success: true, message: "logout succesful"} as IResponse);


  } catch (error:any) {
    res.status(500).json({success: false, message: error.message} as IResponse)
  }
}
