const mongoose = require("mongoose");
const MenuItem = require("../models/MenuItem");
const Restaurant = require("../models/Restaurant");

function validId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function createMenuItem(req, res) {
  try {
    const { name, price, isAvailable } = req.body;
    const { id: restaurantId } = req.params;

    if (!validId(restaurantId)) {
      return res.status(400).json({ message: "Invalid restaurant ID" });
    }

    if (!name || price === undefined) {
      return res.status(400).json({
        message: "name and price are required"
      });
    }

    const restaurant = await Restaurant.findById(restaurantId);

    if (!restaurant) {
      return res.status(404).json({
        message: "Restaurant not found"
      });
    }

    const item = await MenuItem.create({
      restaurantId,
      name,
      price,
      isAvailable: isAvailable === undefined ? true : isAvailable
    });

    res.status(201).json({
      message: "Menu item added successfully",
      item
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function updateMenuItem(req, res) {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ message: "Invalid menu item ID" });
    }

    const item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({
        message: "Menu item not found"
      });
    }

    res.status(200).json({
      message: "Menu item updated successfully",
      item
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function deleteMenuItem(req, res) {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ message: "Invalid menu item ID" });
    }

    const item = await MenuItem.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Menu item not found"
      });
    }

    res.status(200).json({
      message: "Menu item deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
};