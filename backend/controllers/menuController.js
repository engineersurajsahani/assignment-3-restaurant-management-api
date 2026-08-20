const MenuItem = require("../models/MenuItem");
const Restaurant = require("../models/Restaurant");

const getMenuItems = async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        const menuItems = await MenuItem.find({
            restaurantId: req.params.id
        });

        res.status(200).json(menuItems);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch menu items",
            error: error.message
        });
    }
};

const createMenuItem = async (req, res) => {
    try {
        const { name, price, isAvailable } = req.body;

        const restaurant = await Restaurant.findById(req.params.id);

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        const menuItem = await MenuItem.create({
            restaurantId: req.params.id,
            name,
            price,
            isAvailable
        });

        res.status(201).json({
            message: "Menu item created successfully",
            menuItem
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create menu item",
            error: error.message
        });
    }
};

const updateMenuItem = async (req, res) => {
    try {
        const menuItem = await MenuItem.findByIdAndUpdate(
            req.params.id,
            req.body,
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

        res.status(200).json({
            message: "Menu item updated successfully",
            menuItem
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update menu item",
            error: error.message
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

        res.status(200).json({
            message: "Menu item deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete menu item",
            error: error.message
        });
    }
};

module.exports = {
    getMenuItems,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem
};