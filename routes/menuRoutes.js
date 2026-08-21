const express = require("express");
const protect = require("../middleware/auth");

const {
  updateMenuItem,
  deleteMenuItem
} = require("../controllers/menuController");

const router = express.Router();

router.put("/:id", protect, updateMenuItem);
router.delete("/:id", protect, deleteMenuItem);

module.exports = router;