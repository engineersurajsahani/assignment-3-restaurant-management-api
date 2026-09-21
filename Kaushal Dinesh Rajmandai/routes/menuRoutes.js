const express = require('express');
const MenuItem = require('../models/MenuItem');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!item) return res.status(404).json({ message: "Menu item not found" });
        res.status(200).json({ message: "Menu item updated successfully", menuItem: item });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const item = await MenuItem.findByIdAndDelete(req.params.id);
        if (!item) return res.status(404).json({ message: "Menu item not found" });
        res.status(200).json({ message: "Menu item deleted successfully", menuItem: item });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;