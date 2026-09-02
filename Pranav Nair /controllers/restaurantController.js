const mongoose = require("mongoose");
const Restaurant = require("../models/Restaurant");
const MenuItem = require("../models/MenuItem");

function validId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function getRestaurants(req, res) {
  try {
    const restaurants = await Restaurant.find().sort({ createdAt: -1 });
    res.status(200).json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getRestaurantById(req, res) {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ message: "Invalid restaurant ID" });
    }

    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    res.status(200).json(restaurant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function createRestaurant(req, res) {
  try {
    const { name, city, address, cuisine, rating } = req.body;

    if (!name || !city || !address || !cuisine || rating === undefined) {
      return res.status(400).json({
        message: "name, city, address, cuisine and rating are required"
      });
    }

    const restaurant = await Restaurant.create({
      name,
      city,
      address,
      cuisine,
      rating
    });

    res.status(201).json({
      message: "Restaurant created successfully",
      restaurant
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function updateRestaurant(req, res) {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ message: "Invalid restaurant ID" });
    }

    const restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    res.status(200).json({
      message: "Restaurant updated successfully",
      restaurant
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function deleteRestaurant(req, res) {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ message: "Invalid restaurant ID" });
    }

    const restaurant = await Restaurant.findByIdAndDelete(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    await MenuItem.deleteMany({ restaurantId: req.params.id });

    res.status(200).json({
      message: "Restaurant deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getRestaurantMenu(req, res) {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ message: "Invalid restaurant ID" });
    }

    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    const menu = await MenuItem.find({
      restaurantId: req.params.id
    }).sort({ name: 1 });

    res.status(200).json(menu);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getTopRestaurants(req, res) {
  try {
    const restaurants = await Restaurant.find()
      .sort({ rating: -1 })
      .limit(5);

    res.status(200).json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  getRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  getRestaurantMenu,
  getTopRestaurants
};