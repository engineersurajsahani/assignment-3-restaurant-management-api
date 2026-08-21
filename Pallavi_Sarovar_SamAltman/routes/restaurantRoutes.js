const express = require("express");

const {
    getRestaurants,
    getRestaurantById,
    createRestaurant,
    updateRestaurant,
    deleteRestaurant,
    getTopRestaurants
} = require("../controllers/restaurantController");

const protect = require("../middleware/authMiddleware");

const restaurantValidator = require("../validators/restaurantValidator");

const router = express.Router();

router.get("/", getRestaurants);

router.get("/top", getTopRestaurants);

router.get("/:id", getRestaurantById);

router.post(
    "/",
    protect,
    restaurantValidator,
    createRestaurant
);

router.put(
    "/:id",
    protect,
    restaurantValidator,
    updateRestaurant
);

router.delete(
    "/:id",
    protect,
    deleteRestaurant
);

module.exports = router;