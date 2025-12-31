import { model, Schema } from "mongoose";

const classSchema = Schema({
  classname: {
    type: String,
    required: true,
  },
  teacherId: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  studentIds: [
    {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  ],
});

export const Class = model("Class", classSchema);
