import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  // studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  subject: { type: String, required: true },
  faculty: { type: String, required: true },
  rating: { type: String, required: true },
  feedback: { type: String },
  submittedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Feedback", feedbackSchema);
