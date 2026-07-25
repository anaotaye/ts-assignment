import express from "express";
import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudentById,
  deleteStudentById,
} from "../controllers/studentsControllers.js";

const router = express.Router();

// GET all students
router.get("/", getAllStudents);

// GET a student by id
router.get("/:id", getStudentById);

// POST a new student
router.post("/", createStudent);

// PUT/update a student by id
router.patch("/:id", updateStudentById);

// DELETE a student by id
router.delete("/:id", deleteStudentById);

export default router;
