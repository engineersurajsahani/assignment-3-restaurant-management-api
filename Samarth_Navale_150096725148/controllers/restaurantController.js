const RestaurantModel = require("../models/Restaurants");
const MenuItemModel = require("../models/MenuItems");

const getAllRestaurants = async (req, res) => {
  try {
    const restaurantList = await RestaurantModel.find();
    return res.status(200).json(restaurantList);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const getTopRestaurants = async (req, res) => {
  try {
    const topRatedList = await RestaurantModel.find().sort({ rating: -1 }).limit(5);
    return res.status(200).json(topRatedList);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const getRestaurantById = async (req, res) => {
  try {
    const targetRestaurant = await RestaurantModel.findById(req.params.id);

    if (!targetRestaurant) {
      return res.status(404).json({ message: "Restaurant not Found" });
    }

    return res.status(200).json(targetRestaurant);
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "invalid restaurant id!" });
    }
    return res.status(500).json({ message: err.message });
  }
};

const createRestaurant = async (req, res) => {
  try {
    const { name, city, address, cuisine, rating } = req.body;

    if (!name) {
      return res.status(400).json({ message: "name is required!" });
    } else if (!city) {
      return res.status(400).json({ message: "city is required!" });
    } else if (!address) {
      return res.status(400).json({ message: "address is required!" });
    } else if (!cuisine) {
      return res.status(400).json({ message: "cuisine is required!" });
    } else if (rating === undefined) {
      return res.status(400).json({ message: "rating is required!" });
    }

    if (rating < 0 || rating > 5) {
      return res
        .status(400)
        .json({ message: "rating must be between 0 and 5!" });
    }

    const newRestaurant = await RestaurantModel.create({
      name,
      city,
      address,
      cuisine,
      rating,
    });

    return res.status(201).json({
      message: "restaurant created successfully!!!!",
      restaurant: newRestaurant,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const updateRestaurant = async (req, res) => {
  try {
    const { name, city, address, cuisine, rating } = req.body;

    if (!name) {
      return res.status(400).json({ message: "name is required!" });
    } else if (!city) {
      return res.status(400).json({ message: "city is required!" });
    } else if (!address) {
      return res.status(400).json({ message: "address is required!" });
    } else if (!cuisine) {
      return res.status(400).json({ message: "cuisine is required!" });
    } else if (rating === undefined) {
      return res.status(400).json({ message: "rating is required!" });
    }

    if (rating < 0 || rating > 5) {
      return res
        .status(400)
        .json({ message: "rating must be between 0 and 5!" });
    }

    const updatedRestaurant = await RestaurantModel.findByIdAndUpdate(
      req.params.id,
      { name, city, address, cuisine, rating },
      { returnDocument: "after", runValidators: true }
    );

    if (!updatedRestaurant) {
      return res.status(404).json({ message: "Restaurant not Found" });
    }

    return res.status(200).json({
      message: "restaurant updated successfully!!!!",
      restaurant: updatedRestaurant,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "invalid restaurant id!" });
    }
    return res.status(500).json({ message: err.message });
  }
};

const deleteRestaurant = async (req, res) => {
  try {
    const deletedRestaurant = await RestaurantModel.findByIdAndDelete(req.params.id);

    if (!deletedRestaurant) {
      return res.status(404).json({ message: "Restaurant not Found" });
    }

    await MenuItemModel.deleteMany({ restaurantId: deletedRestaurant._id });

    return res.status(200).json({
      message: "restaurant deleted successfully!!!!",
      restaurant: deletedRestaurant,
    });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ message: "invalid restaurant id!" });
    }
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllRestaurants,
  getTopRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
};
