const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const logger = require("./middleware/logger");

const authRoutes = require("./routes/authRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const menuRoutes = require("./routes/menuRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(logger);

// Welcome route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to Restaurant Management API"
  });
});

// Routes
app.use("/", authRoutes);
app.use("/restaurants", restaurantRoutes);
app.use("/menu", menuRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
  console.log("MongoDB connected");

  app.listen(5001, () => {
    console.log("Server running on port 5001");
  });
})
.catch((error) => {
  console.error("MongoDB connection failed:", error.message);
});