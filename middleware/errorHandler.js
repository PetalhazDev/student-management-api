
const errorHandler = (err, req, res, next) => {

    // Log the full error in the terminal
    console.error(err.stack);

    // Default status code
    let statusCode = err.statusCode || 500;

    // Default error message
    let message = err.message || "Internal server error";

    // Handle invalid MongoDB IDs
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID or data format";
    }

    // Handle Mongoose validation errors
    if (err.name === "ValidationError") {
        statusCode = 400;

        message = Object.values(err.errors)
            .map(error => error.message)
            .join(", ");
    }

    // Handle duplicate MongoDB records
    if (err.code === 11000) {
        statusCode = 409;

        const field = Object.keys(err.keyValue || {})[0];

        message = `${field || "Field"} already exists`;
    }

    // Send the error response
    res.status(statusCode).json({
        success: false,
        message
    });
};

// Export error handler
module.exports = errorHandler;
