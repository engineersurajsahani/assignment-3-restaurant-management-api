const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const authMiddleware = require("./middleware/auth");
const restaurantRoutes = require("./routes/restaurants");
const menuRoutes = require("./routes/menu");

const app = express();

app.use(express.json());
app.use("/restaurants", restaurantRoutes);
app.use("/", menuRoutes);
app.use("/", authRoutes);
app.get("/protected", authMiddleware, (req, res) => {
    res.json({
        message: "You accessed a protected route",
        user: req.user
    });
});
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Restaurant API"
    });
});

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");

        app.listen(process.env.PORT, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Error:", error.message);
    });

    app.get("/test", (req, res) => {
    res.json({
        message: "API is working"
    });
});
