
const mongoose = require("mongoose");

// Create the student schema
const studentSchema = new mongoose.Schema({

    // Student's full name
    name: {
        type: String,
        required: true,
        trim: true
    },

    // Student's email address
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    // Student's age
    age: {
        type: Number,
        required: true,
        min: 5
    },

    // Student's gender
    gender: {
        type: String,
        required: true,
        enum: ["Male", "Female"]
    },

    // Student's class
    studentClass: {
        type: String,
        required: true,
        trim: true
    },

    // Student's registration number
    registrationNumber: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true
    },

    // Student's course
    course: {
        type: String,
        required: true,
        trim: true
    }

}, {
    timestamps: true
});

// Create the Student model
const Student = mongoose.model("Student", studentSchema);

// Export the model
module.exports = Student;
