const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const logger = require("./middleware/logger");

const authRoutes = require("./routes/authRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const menuRoutes = require("./routes/menuRoutes");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Restaurant Management API"
    });
});

app.get("/test", (req, res) => {
    res.status(200).json({
        message: "API is working perfectly"
    });
});

app.use("/", authRoutes);
app.use("/restaurants", restaurantRoutes);
app.use("/", menuRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Restaurant API is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error(
            "MongoDB connection failed:",
            error.message
        );
    });