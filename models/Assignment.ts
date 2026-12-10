import mongoose, { Schema, models } from "mongoose";

const AssignmentSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  subject: { type: String, required: true },
  classname: { type: String, required: true },
  teacherId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  dueDate: { type: Date, required: true },
  totalMarks: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default
  models.Assignment || mongoose.model("Assignment", AssignmentSchema);