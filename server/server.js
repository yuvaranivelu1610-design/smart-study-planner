
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const studySessionRoutes = require("./routes/studySessionRoutes");

const app = express();

// Middleware
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://smart-study-planner-2abuhrarn-yuvarani-ecommerce.vercel.app",
        "https://smart-study-planner-app-orpin.vercel.app"
    ]
}));

app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/sessions", studySessionRoutes);

// Test Route
app.get("/", (req, res) => {
    res.send("Smart Study Planner API is running!");
});

// Server Port
const PORT = process.env.PORT || 5000;

// Connect Database and Start Server
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
        process.exit(1);
    });
