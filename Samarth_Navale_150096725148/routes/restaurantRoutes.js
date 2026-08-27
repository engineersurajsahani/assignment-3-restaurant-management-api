const express = require("express");
const verifyToken = require("../middleware/auth");
const {
  getAllRestaurants,
  getTopRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} = require("../controllers/restaurantController");
const {
  getMenuByRestaurant,
  createMenuItem,
} = require("../controllers/menuController");

const restaurantRouter = express.Router();

restaurantRouter.get("/top", getTopRestaurants);
restaurantRouter.get("/", getAllRestaurants);
restaurantRouter.get("/:id", getRestaurantById);
restaurantRouter.get("/:id/menu", getMenuByRestaurant);

restaurantRouter.post("/", verifyToken, createRestaurant);
restaurantRouter.put("/:id", verifyToken, updateRestaurant);
restaurantRouter.delete("/:id", verifyToken, deleteRestaurant);
restaurantRouter.post("/:id/menu", verifyToken, createMenuItem);

module.exports = restaurantRouter;
