import Subject from "../models/Subject.js";

// Get all subjects
export const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find().sort("name");
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Add subject with faculties
export const addSubject = async (req, res) => {
  try {
    const { name, faculties } = req.body;

    const subject = new Subject({
      name,
      faculties: faculties && faculties.length > 0 ? faculties : []
    });

    await subject.save();
    res.json(subject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update subject name or faculties
export const updateSubject = async (req, res) => {
  try {
    const { name, faculties } = req.body;

    const updated = await Subject.findByIdAndUpdate(
      req.params.id,
      { ...(name && { name }), ...(faculties && { faculties }) },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Subject not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete subject
export const deleteSubject = async (req, res) => {
  try {
    const deleted = await Subject.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Subject not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Add faculty to subject
export const addFacultyToSubject = async (req, res) => {
  try {
    const { faculty } = req.body;
    const subject = await Subject.findById(req.params.id);

    if (!subject) return res.status(404).json({ error: "Subject not found" });

    subject.faculties.push(faculty);
    await subject.save();

    res.json(subject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Remove faculty from subject
export const removeFacultyFromSubject = async (req, res) => {
  try {
    const { faculty } = req.body;
    const subject = await Subject.findById(req.params.id);

    if (!subject) return res.status(404).json({ error: "Subject not found" });

    subject.faculties = subject.faculties.filter(f => f !== faculty);
    await subject.save();

    res.json(subject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
