require("dotenv").config({ quiet: true });

const express = require("express");
const connectDatabase = require("./config/db");
const requestLogger = require("./middleware/logger");
const authRoutes = require("./routes/authRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const menuRoutes = require("./routes/menuRoutes");

const server = express();

server.use(express.json());
server.use(requestLogger);

server.get("/", (req, res) => {
  res.status(200).json({ message: "Welcome to Restaurant APIs" });
});

server.use("/", authRoutes);
server.use("/restaurants", restaurantRoutes);
server.use("/menu", menuRoutes);

server.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const serverPort = process.env.PORT || 3000;

connectDatabase().then(() => {
  if (process.env.NODE_ENV !== "test") {
    server.listen(serverPort, () => {
      console.log(`server is running on port ${serverPort}!!`);
    });
  }
});

module.exports = server;

