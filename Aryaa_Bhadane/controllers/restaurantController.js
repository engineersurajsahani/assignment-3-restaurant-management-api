const Restaurant = require("../models/Restaurant");
const MenuItem = require("../models/MenuItem");

const getRestaurants = async (req, res) => {
    try {
        const restaurants = await Restaurant.find();

        return res.status(200).json({
            message: "Restaurants fetched successfully",
            count: restaurants.length,
            restaurants
        });
    } catch (error) {
        console.error("Get restaurants error:", error);

        return res.status(500).json({
            message: "Server error while fetching restaurants"
        });
    }
};

const getRestaurantById = async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        return res.status(200).json({
            message: "Restaurant fetched successfully",
            restaurant
        });
    } catch (error) {
        console.error("Get restaurant error:", error);

        return res.status(400).json({
            message: "Invalid restaurant ID"
        });
    }
};

const createRestaurant = async (req, res) => {
    try {
        const { name, city, address, cuisine, rating } = req.body;

        if (
            !name ||
            !city ||
            !address ||
            !cuisine ||
            rating === undefined
        ) {
            return res.status(400).json({
                message: "Name, city, address, cuisine and rating are required"
            });
        }

        const restaurant = await Restaurant.create({
            name,
            city,
            address,
            cuisine,
            rating
        });

        return res.status(201).json({
            message: "Restaurant created successfully",
            restaurant
        });
    } catch (error) {
        console.error("Create restaurant error:", error);

        return res.status(500).json({
            message: "Server error while creating restaurant"
        });
    }
};

const updateRestaurant = async (req, res) => {
    try {
        const { name, city, address, cuisine, rating } = req.body;

        const restaurant = await Restaurant.findByIdAndUpdate(
            req.params.id,
            {
                name,
                city,
                address,
                cuisine,
                rating
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        return res.status(200).json({
            message: "Restaurant updated successfully",
            restaurant
        });
    } catch (error) {
        console.error("Update restaurant error:", error);

        return res.status(400).json({
            message: "Invalid restaurant ID or data"
        });
    }
};

const deleteRestaurant = async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndDelete(
            req.params.id
        );

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        await MenuItem.deleteMany({
            restaurantId: req.params.id
        });

        return res.status(200).json({
            message: "Restaurant and its menu items deleted successfully"
        });
    } catch (error) {
        console.error("Delete restaurant error:", error);

        return res.status(400).json({
            message: "Invalid restaurant ID"
        });
    }
};

const getTopRestaurants = async (req, res) => {
    try {
        const restaurants = await Restaurant.find()
            .sort({ rating: -1 })
            .limit(5);

        return res.status(200).json({
            message: "Top 5 restaurants fetched successfully",
            restaurants
        });
    } catch (error) {
        console.error("Get top restaurants error:", error);

        return res.status(500).json({
            message: "Server error while fetching top restaurants"
        });
    }
};

module.exports = {
    getRestaurants,
    getRestaurantById,
    createRestaurant,
    updateRestaurant,
    deleteRestaurant,
    getTopRestaurants
};