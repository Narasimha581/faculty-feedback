import Feedback from "../models/Feedback.js";


// Submit feedback (array of subjects)
export const submitFeedback = async (req, res) => {
  try {
    const { feedbackData } = req.body; // get feedbackData from request body

    if (!feedbackData || !Array.isArray(feedbackData))
      return res.status(400).json({ message: "Invalid feedback data" });

    const feedbacksToSave = feedbackData.map((item) => ({
      subject: item.subject,
      faculty: item.faculty,
      rating: item.rating,
      feedback: item.feedback,
    }));

    const saved = await Feedback.insertMany(feedbacksToSave);
    res.json({ message: "Feedback submitted successfully", data: saved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error saving feedback" });
  }
};




// Get all feedbacks (optional, admin)
export const getAllFeedbacks = async (req, res) => {
  try {
    const allFeedbacks = await Feedback.find().populate("studentId", "rollNo");
    res.json(allFeedbacks);
  } catch (err) {
    res.status(500).json({ message: "Error fetching feedbacks" });
  }
};
