import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  faculties: [{ type: String, required: true }] // list of faculty names
});

export default mongoose.model("Subject", subjectSchema);
