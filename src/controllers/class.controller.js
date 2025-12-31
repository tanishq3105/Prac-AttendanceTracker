import z from "zod";
import { User } from "../models/user.models.js";
import { ApiError } from "../utils/apiError.js";
import { Class } from "../models/class.models.js";
import { ApiSuccess } from "../utils/apiSuccess.js";
import { Attendance } from "../models/attendance.models.js";

const classSchema = z.object({
  classname: z.string(),
});
const studentSchema = z.object({
  studentId: z.string(),
});
export const createClass = async (req, res) => {
  const teacherId = req.userId;
  const role = req.role;
  if (role !== "teacher") {
    throw new ApiError(false, "Forbidden, teacher access required", 403);
  }
  const body = req.body;
  const parsedBody = classSchema.safeParse(body);
  if (!parsedBody.success) {
    throw new ApiError(false, "Invalid request schema", 400);
  }
  const { classname } = parsedBody.data;
  const classExists = await Class.findOne({ teacherId, classname });
  if (classExists) {
    throw new ApiError(false, "Class already exists", 400);
  }
  const data = await Class.create({ classname, teacherId });
  const success = new ApiSuccess(true, data);
  res.status(201).json(success);
};

export const addStudent = async (req, res) => {
  const teacherId = req.userId;
  const role = req.role;
  const classId = req.params.id;
  const body = req.body;
  const parsedBody = studentSchema.safeParse(body);
  if (!parsedBody.success) {
    throw new ApiError(false, "Invalid request schema", 400);
  }
  const { studentId } = parsedBody.data;
  const [studentExists, classExists] = await Promise.all([
    User.findOne({ _id: studentId }),
    Class.findOne({ _id: classId }),
  ]);
  if (!classExists) {
    throw new ApiError(false, "Class not found", 404);
  }
  if (role !== "teacher") {
    throw new ApiError(false, "Forbidden, teacher access required", 403);
  }
  if (classExists.teacherId.toString() !== teacherId) {
    throw new ApiError(false, "Forbidden, not class teacher", 403);
  }
  if (!studentExists) {
    throw new ApiError(false, "Student no found", 404);
  }

  const updatedClass = await Class.findOneAndUpdate(
    { _id: classId },
    { $push: { studentIds: studentId } },
    { new: true }
  );
  const success = new ApiSuccess(true, updatedClass);
  res.status(200).json(success);
};

export const getClassData = async (req, res) => {
  const userId = req.userId;
  const classId = req.params.id;
  const classExists = await Class.findOne({ _id: classId }).populate({
    path: "studentIds",
    select: "name email",
  });
  if (!classExists) {
    throw new ApiError(false, "Class not found", 404);
  }
  const isTeacher = classExists.teacherId.toString() === userId;
  const isStudent = classExists.studentIds.some(
    (student) => student._id.toString() === userId
  );

  if (!isTeacher && !isStudent) {
    throw new ApiError(
      false,
      "Forbidden, not the class teacher or student of the class",
      403
    );
  }
  const success = new ApiSuccess(true, classExists);
  res.status(200).json(success);
};

export const getStudentsData = async (req, res) => {
  const role = req.role;
  if (role !== "teacher") {
    throw new ApiError(false, "Forbidden, teacher access required");
  }
  const getStudents = await User.find({ role: "student" }).select(
    "-password -__v"
  );
  const success = new ApiSuccess(true, getStudents);
  res.status(200).json(success);
};

export const getAttendanceDetails = async (req, res) => {
  const role = req.role;
  const classId = req.params.id;
  const userId = req.userId;
  if (role !== "student") {
    throw new ApiError(false, "Forbidden, student access required", 403);
  }
  const classExists = await Class.findOne({ _id: classId });
  if (!classExists) {
    throw new ApiError(false, "Class not found", 404);
  }
  const isStudentPresent = classExists.studentIds.includes(userId);
  if (!isStudentPresent) {
    throw new ApiError(false, "Student not enrolled in this class");
  }

  const getAttendance = await Attendance.findOne({ studentId: userId });
  const success = new ApiSuccess(true, getAttendance);
  res.status(200).json(success);
};
