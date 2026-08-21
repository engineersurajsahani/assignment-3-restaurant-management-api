const express = require('express');
const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Top 5 restaurants by rating (must be above /:id to avoid route conflict)
router.get('/top', async (req, res) => {
    try {
        const topRestaurants = await Restaurant.find().sort({ rating: -1 }).limit(5);
        res.status(200).json(topRestaurants);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const restaurants = await Restaurant.find();
        res.status(200).json(restaurants);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);
        if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
        res.status(200).json(restaurant);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/', authMiddleware, async (req, res) => {
    try {
        const { name, city, address, cuisine, rating } = req.body;
        if (!name || !city || !address || !cuisine || rating === undefined) {
            return res.status(400).json({ message: "name, city, address, cuisine, and rating are required" });
        }

        const newRestaurant = new Restaurant({ name, city, address, cuisine, rating });
        await newRestaurant.save();
        res.status(201).json({ message: "Restaurant added successfully", restaurant: newRestaurant });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
        res.status(200).json({ message: "Restaurant updated successfully", restaurant });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
        if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
        res.status(200).json({ message: "Restaurant deleted successfully", restaurant });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Menu items for a specific restaurant
router.get('/:id/menu', async (req, res) => {
    try {
        const items = await MenuItem.find({ restaurantId: req.params.id });
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/:id/menu', authMiddleware, async (req, res) => {
    try {
        const { name, price, isAvailable } = req.body;
        if (!name || price === undefined) {
            return res.status(400).json({ message: "name and price are required" });
        }

        const newItem = new MenuItem({
            restaurantId: req.params.id,
            name,
            price,
            isAvailable: isAvailable !== undefined ? isAvailable : true
        });
        await newItem.save();
        res.status(201).json({ message: "Menu item added successfully", menuItem: newItem });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;