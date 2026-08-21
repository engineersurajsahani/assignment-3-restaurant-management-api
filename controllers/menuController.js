const mongoose = require("mongoose");
const MenuItem = require("../models/MenuItem");
const Restaurant = require("../models/Restaurant");

const getMenuItemsByRestaurant = async (req, res) => {
    try {
        const { restaurantId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(restaurantId)) {
            return res.status(400).json({
                message: "Invalid restaurant ID"
            });
        }

        const restaurant = await Restaurant.findById(restaurantId);

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        const menuItems = await MenuItem.find({
            restaurantId
        });

        return res.status(200).json({
            message: "Menu items fetched successfully",
            restaurant: {
                id: restaurant._id,
                name: restaurant.name
            },
            count: menuItems.length,
            menuItems
        });
    } catch (error) {
        console.error("Get menu items error:", error);

        return res.status(500).json({
            message: "Server error while fetching menu items"
        });
    }
};

const createMenuItem = async (req, res) => {
    try {
        const { restaurantId } = req.params;
        const { name, price, isAvailable } = req.body;

        if (!name || price === undefined) {
            return res.status(400).json({
                message: "Name and price are required"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(restaurantId)) {
            return res.status(400).json({
                message: "Invalid restaurant ID"
            });
        }

        const restaurant = await Restaurant.findById(restaurantId);

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        const menuItem = await MenuItem.create({
            restaurantId,
            name,
            price,
            isAvailable:
                isAvailable === undefined ? true : isAvailable
        });

        return res.status(201).json({
            message: "Menu item created successfully",
            menuItem
        });
    } catch (error) {
        console.error("Create menu item error:", error);

        return res.status(500).json({
            message: "Server error while creating menu item"
        });
    }
};

const updateMenuItem = async (req, res) => {
    try {
        const { name, price, isAvailable } = req.body;

        const menuItem = await MenuItem.findByIdAndUpdate(
            req.params.id,
            {
                name,
                price,
                isAvailable
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!menuItem) {
            return res.status(404).json({
                message: "Menu item not found"
            });
        }

        return res.status(200).json({
            message: "Menu item updated successfully",
            menuItem
        });
    } catch (error) {
        console.error("Update menu item error:", error);

        return res.status(400).json({
            message: "Invalid menu item ID or data"
        });
    }
};

const deleteMenuItem = async (req, res) => {
    try {
        const menuItem = await MenuItem.findByIdAndDelete(
            req.params.id
        );

        if (!menuItem) {
            return res.status(404).json({
                message: "Menu item not found"
            });
        }

        return res.status(200).json({
            message: "Menu item deleted successfully"
        });
    } catch (error) {
        console.error("Delete menu item error:", error);

        return res.status(400).json({
            message: "Invalid menu item ID"
        });
    }
};

module.exports = {
    getMenuItemsByRestaurant,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem
};