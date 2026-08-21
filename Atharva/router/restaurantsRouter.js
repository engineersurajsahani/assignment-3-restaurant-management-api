const express = require('express');
const router = express.Router();
const User = require('../models/users');
const Restaurants = require('../models/restaurant');
const MenuItem = require('../models/menu');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middleware/restaurant_middleware');


router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username) {
            return res.status(400).json({ message: 'Username is required' });
        }
        if (!email) {
            return res.status(400).json({ message: 'Email is required' });
        }
        if (!password) {
            return res.status(400).json({ message: 'Password is required' });
        }
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: 'Username already exists' });
        }
        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        const hashPassword = await bcrypt.hash(password, 10);
        const newUser = {
            username,
            email,
            password: hashPassword
        }
        const user = new User(newUser);
        await user.save();
        return res.status(201).json({message: 'User registered successfully',user: {id: user._id, username: user.username, email: user.email}
        });
    }

    catch (error) {
        return res.status(500).json({ message: error.message });

    }
});
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email) {
            return res.status(400).json({ message: 'Email is required' });
        }
        if (!password) {
            return res.status(400).json({ message: 'Password is required' });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const token = jwt.sign({ id: user._id, username: user.username, email: user.email }, 'restaurant123', { expiresIn: '1h' });
        return res.status(200).json({ message: 'Login successful', token });
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

router.get('/',(req,res)=>{
    try {
        return res.status(201).json({message:" Welcome to Restaurant Management API "});
    } catch (error) {
        return res.status(500).json({message:error.message})
        
    }
})

router.get('/restaurants', async (req, res) => {
    try {
        const restaurants = await Restaurants.find({});
        return res.status(200).json(restaurants);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});


router.get('/restaurants/:id', async (req, res) => {
    try {
        const restaurant = await Restaurants.findById(req.params.id);

        if (!restaurant) {
            return res.status(404).json({
                message: 'Restaurant not found'
            });
        }

        return res.status(200).json(restaurant);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});


router.post('/restaurants', authMiddleware, async (req, res) => {
    try {
        const { name, city, address, cuisine, rate } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Name is required' });
        }

        if (!city) {
            return res.status(400).json({ message: 'City is required' });
        }

        if (!address) {
            return res.status(400).json({ message: 'Address is required' });
        }

        if (!cuisine) {
            return res.status(400).json({ message: 'Cuisine is required' });
        }

        if (rate === undefined) {
            return res.status(400).json({ message: 'Rate is required' });
        }

        const restaurant = new Restaurants({
            name,
            city,
            address,
            cuisine,
            rate
        });

        await restaurant.save();

        return res.status(201).json({
            message: 'Restaurant added successfully',
            restaurant
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
});


router.put('/restaurants/:id', authMiddleware, async (req, res) => {
    try {
        const restaurant = await Restaurants.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!restaurant) {
            return res.status(404).json({
                message: 'Restaurant not found'
            });
        }

        res.status(200).json({
            message: 'Restaurant updated successfully',
            restaurant
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


router.delete('/restaurants/:id', authMiddleware, async (req, res) => {
    try {
        const restaurant = await Restaurants.findByIdAndDelete(
            req.params.id
        );

        if (!restaurant) {
            return res.status(404).json({
                message: 'Restaurant not found'
            });
        }

        await MenuItem.deleteMany({
            restaurantId: req.params.id
        });

        res.status(200).json({
            message: 'Restaurant deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


router.get('/restaurants/:id/menu', async (req, res) => {
    try {
        const restaurant = await Restaurants.findById(req.params.id);

        if (!restaurant) {
            return res.status(404).json({
                message: 'Restaurant not found'
            });
        }

        const menuItems = await MenuItem.find({
            restaurantId: req.params.id
        });

        res.status(200).json(menuItems);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


router.post('/restaurants/:id/menu', authMiddleware, async (req, res) => {
    try {
        const restaurant = await Restaurants.findById(req.params.id);

        if (!restaurant) {
            return res.status(404).json({
                message: 'Restaurant not found'
            });
        }

        const { name, price, isAvailable } = req.body;

        if (!name) {
            return res.status(400).json({
                message: 'Menu item name is required'
            });
        }

        if (price === undefined) {
            return res.status(400).json({
                message: 'Price is required'
            });
        }

        if (isAvailable === undefined) {
            return res.status(400).json({
                message: 'Availability is required'
            });
        }

        const menuItem = new MenuItem({
            restaurantId: req.params.id,
            name,
            price,
            isAvailable
        });

        await menuItem.save();

        res.status(201).json({
            message: 'Menu item added successfully',
            menuItem
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


router.put('/menu/:id', authMiddleware, async (req, res) => {
    try {
        const menuItem = await MenuItem.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!menuItem) {
            return res.status(404).json({
                message: 'Menu item not found'
            });
        }

        res.status(200).json({
            message: 'Menu item updated successfully',
            menuItem
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


router.delete('/menu/:id', authMiddleware, async (req, res) => {
    try {
        const menuItem = await MenuItem.findByIdAndDelete(
            req.params.id
        );

        if (!menuItem) {
            return res.status(404).json({
                message: 'Menu item not found'
            });
        }

        res.status(200).json({
            message: 'Menu item deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
module.exports=router;