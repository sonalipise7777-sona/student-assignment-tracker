import mongoose, { Schema, models } from "mongoose";

const ClassSchema = new Schema({
  classname: { type: String, required: true },
  section: { type: String, required: true },
  academicYear: { type: String, required: true },
});

export default models.Class || mongoose.model("Class", ClassSchema);