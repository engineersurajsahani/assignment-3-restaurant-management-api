const express = require("express");

const {
    getMenuItemsByRestaurant,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem
} = require("../controllers/menuController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
    "/restaurants/:restaurantId/menu",
    getMenuItemsByRestaurant
);

router.post(
    "/restaurants/:restaurantId/menu",
    authMiddleware,
    createMenuItem
);

router.put(
    "/menu/:id",
    authMiddleware,
    updateMenuItem
);

router.delete(
    "/menu/:id",
    authMiddleware,
    deleteMenuItem
);

module.exports = router;