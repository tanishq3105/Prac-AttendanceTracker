import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  addStudent,
  createClass,
  getAttendanceDetails,
  getClassData,
  getStudentsData,
} from "../controllers/class.controller.js";

const router = Router();
router.route("/").post(authMiddleware, asyncHandler(createClass));
router.route("/students").get(authMiddleware, asyncHandler(getStudentsData));
router.route("/:id/add-student").post(authMiddleware, asyncHandler(addStudent));
router.route("/:id").get(authMiddleware, asyncHandler(getClassData));
router
  .route("/:id/my-attendance")
  .get(authMiddleware, asyncHandler(getAttendanceDetails));

export default router;
