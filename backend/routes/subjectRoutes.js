import express from "express";
import {
  getSubjects,
  addSubject,
  updateSubject,
  deleteSubject,
  addFacultyToSubject,
  removeFacultyFromSubject
} from "../controllers/subjectController.js";

const router = express.Router();

router.get("/", getSubjects);
router.post("/add", addSubject);
router.put("/:id", updateSubject);
router.delete("/:id", deleteSubject);

// Faculty-specific routes
router.post("/:id/add-faculty", addFacultyToSubject);
router.post("/:id/remove-faculty", removeFacultyFromSubject);

export default router;
