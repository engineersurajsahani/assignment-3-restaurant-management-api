const MenuItemModel = require("../models/MenuItems");
const RestaurantModel = require("../models/Restaurants");

const getMenuByRestaurant = async (req, res) => {
  try {
    const parentRestaurant = await RestaurantModel.findById(req.params.id);

    if (!parentRestaurant) {
      return res.status(404).json({ message: "Restaurant not Found" });
    }

    const items = await MenuItemModel.find({ restaurantId: req.params.id });
    return res.status(200).json(items);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "invalid restaurant id!" });
    }
    return res.status(500).json({ message: err.message });
  }
};

const createMenuItem = async (req, res) => {
  try {
    const { name, price, isAvailable } = req.body;

    if (!name) {
      return res.status(400).json({ message: "name is required!" });
    } else if (price === undefined) {
      return res.status(400).json({ message: "price is required!" });
    }

    if (price < 0) {
      return res.status(400).json({ message: "price cannot be negative!" });
    }

    const parentRestaurant = await RestaurantModel.findById(req.params.id);

    if (!parentRestaurant) {
      return res.status(404).json({ message: "Restaurant not Found" });
    }

    const newMenuItem = await MenuItemModel.create({
      restaurantId: req.params.id,
      name,
      price,
      isAvailable: isAvailable === undefined ? true : isAvailable,
    });

    return res.status(201).json({
      message: "menu item created successfully!!!!",
      menuItem: newMenuItem,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "invalid restaurant id!" });
    }
    return res.status(500).json({ message: err.message });
  }
};

const updateMenuItem = async (req, res) => {
  try {
    const { name, price, isAvailable } = req.body;

    if (!name) {
      return res.status(400).json({ message: "name is required!" });
    } else if (price === undefined) {
      return res.status(400).json({ message: "price is required!" });
    }

    if (price < 0) {
      return res.status(400).json({ message: "price cannot be negative!" });
    }

    const updatedMenuItem = await MenuItemModel.findByIdAndUpdate(
      req.params.id,
      { name, price, isAvailable },
      { returnDocument: "after", runValidators: true }
    );

    if (!updatedMenuItem) {
      return res.status(404).json({ message: "Menu item not Found" });
    }

    return res.status(200).json({
      message: "menu item updated successfully!!!!",
      menuItem: updatedMenuItem,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "invalid menu item id!" });
    }
    return res.status(500).json({ message: err.message });
  }
};

const deleteMenuItem = async (req, res) => {
  try {
    const deletedMenuItem = await MenuItemModel.findByIdAndDelete(req.params.id);

    if (!deletedMenuItem) {
      return res.status(404).json({ message: "Menu item not Found" });
    }

    return res.status(200).json({
      message: "menu item deleted successfully!!!!",
      menuItem: deletedMenuItem,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "invalid menu item id!" });
    }
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getMenuByRestaurant,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
};
