
const Student = require("../models/Student");

// Fields users are allowed to create or update
const allowedFields = [
    "name",
    "email",
    "age",
    "gender",
    "studentClass",
    "registrationNumber",
    "course"
];

// Helper function for duplicate key errors
const handleDuplicateError = (error) => {
    const duplicateField = Object.keys(error.keyValue || {})[0];

    return {
        status: 409,
        message: `${duplicateField || "Field"} already exists`
    };
};

// CREATE: Register a new student
exports.createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student registered successfully",
            student
        });

    } catch (error) {

        if (error.code === 11000) {
            const duplicate = handleDuplicateError(error);

            return res.status(duplicate.status).json({
                message: duplicate.message
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Student validation failed",
                errors: Object.values(error.errors).map(
                    item => item.message
                )
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// READ: Retrieve all students
exports.getAllStudents = async (req, res) => {
    try {

        const {
            search,
            studentClass,
            gender,
            course,
            sort
        } = req.query;

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1
        ) {
            return res.status(400).json({
                message: "Page and limit must be positive integers"
            });
        }

        if (limit > 100) {
            return res.status(400).json({
                message: "Maximum limit is 100 students per page"
            });
        }

        const filter = {};

        if (typeof search === "string" && search.trim()) {

            const safeSearch = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            const searchRegex = new RegExp(safeSearch, "i");

            filter.$or = [
                { name: searchRegex },
                { email: searchRegex },
                { registrationNumber: searchRegex }
            ];
        }

        if (typeof studentClass === "string" && studentClass.trim()) {
            filter.studentClass = studentClass.trim();
        }

        if (typeof gender === "string" && gender.trim()) {
            filter.gender = gender.trim();
        }

        if (typeof course === "string" && course.trim()) {
            filter.course = course.trim();
        }

        const allowedSortFields = [
            "name",
            "age",
            "createdAt",
            "studentClass",
            "registrationNumber"
        ];

        let sortOptions = { createdAt: -1 };

        if (typeof sort === "string" && sort.trim()) {

            const sortValue = sort.trim();

            const sortField = sortValue.startsWith("-")
                ? sortValue.slice(1)
                : sortValue;

            if (!allowedSortFields.includes(sortField)) {
                return res.status(400).json({
                    message: "Invalid sorting field"
                });
            }

            sortOptions = {
                [sortField]: sortValue.startsWith("-") ? -1 : 1
            };
        }

        const skip = (page - 1) * limit;

        const totalStudents = await Student.countDocuments(filter);

        const students = await Student.find(filter)
            .sort(sortOptions)
            .skip(skip)
            .limit(limit);

        const totalPages = Math.ceil(totalStudents / limit);

        res.status(200).json({
            message: "Students retrieved successfully",
            totalStudents,
            currentPage: page,
            totalPages,
            limit,
            students
        });

    } catch (error) {

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// READ: Retrieve one student by ID
exports.getStudentById = async (req, res) => {
    try {

        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student retrieved successfully",
            student
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// UPDATE: Update student details
exports.updateStudent = async (req, res) => {
    try {

        // Only allow approved student fields
        const updateData = {};

        Object.keys(req.body).forEach(field => {
            if (allowedFields.includes(field)) {
                updateData[field] = req.body[field];
            }
        });

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update"
            });
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            student
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid student ID or field value"
            });
        }

        if (error.code === 11000) {
            const duplicate = handleDuplicateError(error);

            return res.status(409).json({
                message: duplicate.message
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Student validation failed",
                errors: Object.values(error.errors).map(
                    item => item.message
                )
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// DELETE: Delete a student
exports.deleteStudent = async (req, res) => {
    try {

        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};
