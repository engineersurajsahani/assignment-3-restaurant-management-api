const express = require("express");
const Restaurant = require("../models/restaurant");
const MenuItem = require("../models/MenuItem");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const restaurants = await Restaurant.find();
        res.status(200).json(restaurants);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/top", async (req, res) => {
    try {
        const restaurants = await Restaurant.find()
            .sort({ rating: -1 })
            .limit(5);

        res.status(200).json(restaurants);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        res.status(200).json(restaurant);
    } catch (error) {
        res.status(400).json({
            message: "Invalid restaurant ID"
        });
    }
});

router.post("/", auth, async (req, res) => {
    try {
        const { name, city, address, cuisine, rating } = req.body;

        if (!name || !city || !address || !cuisine || rating === undefined) {
            return res.status(400).json({
                message: "All restaurant fields are required"
            });
        }

        const restaurant = await Restaurant.create({
            name,
            city,
            address,
            cuisine,
            rating
        });

        res.status(201).json(restaurant);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

router.put("/:id", auth, async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        res.status(200).json(restaurant);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

router.delete("/:id", auth, async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndDelete(req.params.id);

        if (!restaurant) {
            return res.status(404).json({
                message: "Restaurant not found"
            });
        }

        await MenuItem.deleteMany({
            restaurantId: req.params.id
        });

        res.status(200).json({
            message: "Restaurant deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid restaurant ID"
        });
    }
});

router.get("/:id/menu", async (req, res) => {
    try {
        const menuItems = await MenuItem.find({
            restaurantId: req.params.id
        });

        res.status(200).json(menuItems);
    } catch (error) {
        res.status(400).json({
            message: "Invalid restaurant ID"
        });
    }
});

router.post("/:id/menu", auth, async (req, res) => {
    try {
        const { name, price, isAvailable } = req.body;

        if (!name || price === undefined) {
            return res.status(400).json({
                message: "Name and price are required"
            });
        }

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

        res.status(201).json(menuItem);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;