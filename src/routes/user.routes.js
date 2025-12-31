import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  getUser,
  loginUser,
  registerUser,
} from "../controllers/user.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();
router.route("/signup").post(asyncHandler(registerUser));
router.route("/login").post(asyncHandler(loginUser));
router.route("/me").get(authMiddleware, asyncHandler(getUser));
export default router;
