const express = require("express");

const {
    getRestaurants,
    getRestaurantById,
    createRestaurant,
    updateRestaurant,
    deleteRestaurant,
    getTopRestaurants
} = require("../controllers/restaurantController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/top", getTopRestaurants);

router.get("/", getRestaurants);

router.get("/:id", getRestaurantById);

router.post("/", authMiddleware, createRestaurant);

router.put("/:id", authMiddleware, updateRestaurant);

router.delete("/:id", authMiddleware, deleteRestaurant);

module.exports = router;