import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  faculties: [{ type: String, required: true }]
});

// Prevent OverwriteModelError by reusing existing model if already compiled
export default mongoose.models.Subject || mongoose.model("Subject", subjectSchema);
