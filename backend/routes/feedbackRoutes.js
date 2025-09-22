import express from "express";
import { submitFeedback, getAllFeedbacks } from "../controllers/feedbackController.js";

const router = express.Router();

// Submit feedback (no auth required)
router.post("/submit", submitFeedback);

// Get all feedbacks (optional: keep it protected if you want only admins to see)
router.get("/", getAllFeedbacks);

export default router;
