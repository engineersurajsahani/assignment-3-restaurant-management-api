const express = require("express");
const verifyToken = require("../middleware/auth");
const {
  updateMenuItem,
  deleteMenuItem,
} = require("../controllers/menuController");

const menuRouter = express.Router();

menuRouter.put("/:id", verifyToken, updateMenuItem);
menuRouter.delete("/:id", verifyToken, deleteMenuItem);

module.exports = menuRouter;
