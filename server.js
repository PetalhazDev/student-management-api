const express = require("express");

require("dotenv").config();

const connectDB = require("./config/db");

// Import student routes
const studentRoutes = require("./routes/studentRoutes");

//Connect the error handler to server.js
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(express.json());

// Main routes
app.get("/", (req, res) => {
    res.send("Welcome to Student Management API");
});

app.get("/api", (req, res) => {
    res.json({
        message: "Student Management API is running",
        status: "success"
    });
});

// Register student routes
app.use("/api/students", studentRoutes);

// Handle unknown routes
app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
});


// Centralized error handling middleware and Centralized error handler (must come last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
