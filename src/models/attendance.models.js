import { model, Schema } from "mongoose";

const attendanceSchema = Schema({
  classId: {
    type: Schema.Types.ObjectId,
    ref: "Class",
  },
  studentId: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  status: {
    type: String,
    enums: "present" | "absent",
    requrired: true,
  },
});

export const Attendance = model("Attendance", attendanceSchema);
