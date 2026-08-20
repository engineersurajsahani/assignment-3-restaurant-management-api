// Restaurant Management API - Assignment 3
// Name: Kaushal Dinesh Rajmandai
// Roll No: 150096725111
// Programme: B.Tech CSE, ITM Skills University

const express = require('express');
require('dotenv').config();
const connectDB = require('./config/db');
const logger = require('./middleware/logger');
const authRoutes = require('./routes/authRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const menuRoutes = require('./routes/menuRoutes');

const app = express();

connectDB();

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
    res.send('Welcome to Restaurant APIs');
});

app.use('/', authRoutes);
app.use('/restaurants', restaurantRoutes);
app.use('/menu', menuRoutes);

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => {
    console.log(`Restaurant API server running on port ${PORT}`);
});