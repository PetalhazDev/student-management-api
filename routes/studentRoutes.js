
const express = require("express");

const router = express.Router();

// Import student controllers
const {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

// Import validation middleware
const validateStudent = require("../middleware/validateStudent");

// GET: Retrieve all students
router.get("/", getAllStudents);

// POST: Register a new student
router.post("/", validateStudent, createStudent);

// GET: Retrieve one student by ID
router.get("/:id", getStudentById);

// PUT: Update student details
router.put("/:id", validateStudent, updateStudent);

// DELETE: Delete a student
router.delete("/:id", deleteStudent);

// Export the router
module.exports = router;
