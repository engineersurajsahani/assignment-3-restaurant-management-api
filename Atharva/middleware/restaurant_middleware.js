const jwt = require('jsonwebtoken');
const RestaurantMiddleware = (req, res, next) => {
    try {
        const token = req.headers.token;
        if (!token) {
            return res.status(400).json({ message: 'No token provided' });
        }
        const decoded = jwt.verify(token, 'restaurant123');
        if (!decoded) { 
            return res.status(400).json({ message: 'Invalid token' });      
        }
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(500).json({ message: error.message });
        
    }}
    module.exports = RestaurantMiddleware;