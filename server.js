const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// Home route
app.get("/", (req, res) => {
    res.send("Calculator API is running 🚀");
});

// Addition
app.get("/add", (req, res) => {
    const { a, b } = req.query;
    const result = Number(a) + Number(b);

    res.json({
        operation: "Addition",
        result: result
    });
});

// Subtraction
app.get("/subtract", (req, res) => {
    const { a, b } = req.query;
    const result = Number(a) - Number(b);

    res.json({
        operation: "Subtraction",
        result: result
    });
});

// Multiplication
app.get("/multiply", (req, res) => {
    const { a, b } = req.query;
    const result = Number(a) * Number(b);

    res.json({
        operation: "Multiplication",
        result: result
    });
});

// Division
app.get("/divide", (req, res) => {
    const { a, b } = req.query;

    if (Number(b) === 0) {
        return res.status(400).json({
            error: "Division by zero is not allowed"
        });
    }

    const result = Number(a) / Number(b);

    res.json({
        operation: "Division",
        result: result
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
