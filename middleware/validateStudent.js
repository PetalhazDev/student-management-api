
const allowedFields = [
    "name",
    "email",
    "age",
    "gender",
    "studentClass",
    "registrationNumber",
    "course"
];

// Student validation middleware
const validateStudent = (req, res, next) => {

    const errors = [];

    const isUpdate = req.method === "PUT";

    const studentData = req.body;

    // Check that the request body is an object
    if (
        !studentData ||
        typeof studentData !== "object" ||
        Array.isArray(studentData)
    ) {
        return res.status(400).json({
            message: "Please provide valid student data"
        });
    }

    // Reject fields that are not allowed
    const invalidFields = Object.keys(studentData).filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        errors.push(
            `Invalid fields: ${invalidFields.join(", ")}`
        );
    }

    // Check that all required fields are provided during registration
    if (!isUpdate) {
        allowedFields.forEach(field => {
            if (
                studentData[field] === undefined ||
                studentData[field] === null ||
                studentData[field] === ""
            ) {
                errors.push(`${field} is required`);
            }
        });
    } else if (Object.keys(studentData).length === 0) {
        errors.push("Provide at least one field to update");
    }

    // Validate name
    if (studentData.name !== undefined) {
        if (
            typeof studentData.name !== "string" ||
            !studentData.name.trim()
        ) {
            errors.push("Name must be a non-empty string");
        }
    }

    // Validate email
    if (studentData.email !== undefined) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            typeof studentData.email !== "string" ||
            !emailPattern.test(studentData.email.trim())
        ) {
            errors.push("Please provide a valid email address");
        }
    }

    // Validate age
    if (studentData.age !== undefined) {
        if (
            typeof studentData.age !== "number" ||
            !Number.isInteger(studentData.age) ||
            studentData.age < 5
        ) {
            errors.push("Age must be an integer of at least 5");
        }
    }

    // Validate gender
    if (studentData.gender !== undefined) {
        if (
            !["Male", "Female"].includes(studentData.gender)
        ) {
            errors.push("Gender must be Male or Female");
        }
    }

    // Validate remaining text fields
    ["studentClass", "registrationNumber", "course"].forEach(field => {
        if (studentData[field] !== undefined) {
            if (
                typeof studentData[field] !== "string" ||
                !studentData[field].trim()
            ) {
                errors.push(`${field} must be a non-empty string`);
            }
        }
    });

    // Return validation errors
    if (errors.length > 0) {
        return res.status(400).json({
            message: "Validation failed",
            errors
        });
    }

    // Continue to the next middleware or controller
    next();
};

module.exports = validateStudent;
