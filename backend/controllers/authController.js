import Student from "../models/student.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Register student
export const registerStudent = async (req, res) => {
  try {
    const { rollNo, password } = req.body;

    // Check if student exists
    const existing = await Student.findOne({ rollNo });
    if (existing) return res.status(400).json({ message: "Student already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new Student({ rollNo, password: hashedPassword });
    await student.save();

    res.json({ message: "Student registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Login student
export const loginStudent = async (req, res) => {
  try {
    const { rollNo, password } = req.body;

    const student = await Student.findOne({ rollNo });
    if (!student) return res.status(400).json({ message: "Student not found" });

    // Compare password
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    // Create JWT token
    const token = jwt.sign(
      { id: student._id, rollNo: student.rollNo },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful", token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
