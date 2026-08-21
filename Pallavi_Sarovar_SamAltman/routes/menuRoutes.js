const express = require("express");

const {
    getMenuItems,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem
} = require("../controllers/menuController");

const protect = require("../middleware/authMiddleware");

const menuValidator = require("../validators/menuValidator");

const router = express.Router();

router.get(
    "/restaurants/:id/menu",
    getMenuItems
);

router.post(
    "/restaurants/:id/menu",
    protect,
    menuValidator,
    createMenuItem
);

router.put(
    "/menu/:id",
    protect,
    menuValidator,
    updateMenuItem
);

router.delete(
    "/menu/:id",
    protect,
    deleteMenuItem
);

module.exports = router;