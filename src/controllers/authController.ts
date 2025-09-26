import {RequestHandler} from "express";
import UserModel from "../models/UserModel";
import jwt from "jsonwebtoken";

export const createUser: RequestHandler = async (req, res) => {
  const {username, email, password} = req.body;

  if (!username || !email || !password) {
    return res
      .status(400)
      .json({success: false, message: "All fields are required"});
  }

  const user = await UserModel.create({
    username,
    email,
    password,
  });
  res.status(201).json({success: true, user});
};

export const login: RequestHandler = async (req, res) => {
  const {email, password} = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({success: false, message: "All fields are required"});
  }

  const user = await UserModel.findOne({email}, {updatedAt: 0, __v: 0});
  if (!user) {
    return res
      .status(401)
      .json({success: false, message: "Email does not exist"});
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res
      .status(401)
      .json({success: false, message: "Incorrect password"});
  }

  const {password: _, ...userData} = user.toObject();

  const token = jwt.sign(
    {id: user._id, role: user.role},
    process.env.JWT_SECRET!,
    {
      expiresIn: "1d",
    }
  );

  res.status(200).json({success: true, user: userData, token});
};
