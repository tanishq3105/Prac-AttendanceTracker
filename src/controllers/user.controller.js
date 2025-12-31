import z from "zod";
import { ApiError } from "../utils/apiError.js";
import { User } from "../models/user.models.js";
import { ApiSuccess } from "../utils/apiSuccess.js";

const registerUserSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string().min(6),
  role: z.enum(["teacher", "student"]),
});
const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});
export const registerUser = async (req, res) => {
  const body = req.body;
  const parsedBody = registerUserSchema.safeParse(body);
  if (!parsedBody.success) {
    throw new ApiError(false, "Invalid request schema", 400);
  }
  const { name, email, password, role } = parsedBody.data;
  const userExists = await User.findOne({ email });
  if (userExists) {
    throw new ApiError(false, "Email already exists", 400);
  }
  const user = await User.create({ name, email, password, role });
  const safeUser = user.toObject();
  delete safeUser.password;
  const success = new ApiSuccess(true, safeUser);
  res.status(201).json(success);
};
export const loginUser = async (req, res) => {
  const body = req.body;
  const parsedBody = loginSchema.safeParse(body);
  if (!parsedBody.success) {
    throw new ApiError(false, "Invalid request schema", 400);
  }
  const { email, password } = parsedBody.data;
  const userExists = await User.findOne({ email });

  if (!userExists) {
    throw new ApiError(false, "Invalid email or password", 400);
  }
  const isPasswordCorrect = await userExists.isPassCorrect(password);
  if (!isPasswordCorrect) {
    throw new ApiError(false, "Invalid email or password", 400);
  }
  const user = await User.findOne({ email });
  const token = user.generateAccessToken();
  const success = new ApiSuccess(true, { token: token });
  res.status(200).json(success);
};
export const getUser = async (req, res) => {
  const userId = req.userId;
  const user = await User.findOne({ _id: userId }).select("-password -__v");
  const success = new ApiSuccess(true, user);
  res.status(200).json(success);
};
