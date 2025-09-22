import express from "express";
import { createStudent, loginStudent } from "../controllers/studentController.js";

const router = express.Router();

// Admin creates student
router.post("/create", createStudent);

// Student login
router.post("/login", loginStudent);

export default router;
