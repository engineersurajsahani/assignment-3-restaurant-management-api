const express = require("express");
const protect = require("../middleware/auth");

const {
  getRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  getRestaurantMenu,
  getTopRestaurants
} = require("../controllers/restaurantController");

const {
  createMenuItem
} = require("../controllers/menuController");

const router = express.Router();

router.get("/top", getTopRestaurants);
router.get("/", getRestaurants);
router.get("/:id/menu", getRestaurantMenu);

router.post("/", protect, createRestaurant);
router.post("/:id/menu", protect, createMenuItem);

router.get("/:id", getRestaurantById);
router.put("/:id", protect, updateRestaurant);
router.delete("/:id", protect, deleteRestaurant);

module.exports = router;