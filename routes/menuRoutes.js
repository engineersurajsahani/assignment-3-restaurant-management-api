const express = require("express");

const {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
} = require("../controllers/menuController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/restaurants/:id/menu", getMenuItems);

router.post(
  "/restaurants/:id/menu",
  authMiddleware,
  createMenuItem
);

router.put("/:id", authMiddleware, updateMenuItem);

router.delete("/:id", authMiddleware, deleteMenuItem);

module.exports = router;