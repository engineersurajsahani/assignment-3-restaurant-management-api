# 🍽️ Restaurant Management API

A backend REST API for managing restaurants and their menu items. This project is built using **Node.js, Express.js, MongoDB, and Mongoose**, with **JWT authentication** for protected operations.

## 🚀 Features

- User registration and login
- JWT-based authentication
- Restaurant CRUD operations
- Get all restaurants
- Get a restaurant by ID
- Create a restaurant
- Update a restaurant
- Delete a restaurant
- Get top-rated restaurants
- Menu item management
- Create menu items
- Get restaurant menu items
- Update menu items
- Delete menu items
- Request validation
- Authentication middleware
- Error handling middleware
- Logger middleware
- MongoDB database integration
- Environment variable configuration

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- express-validator
- Morgan

## 📁 Project Structure

```text
Restaurant_api/
│
└── backend/
    ├── config/
    │   └── db.js
    │
    ├── controllers/
    │   ├── authController.js
    │   ├── menuController.js
    │   └── restaurantController.js
    │
    ├── middleware/
    │   ├── authMiddleware.js
    │   ├── errorMiddleware.js
    │   └── loggerMiddleware.js
    │
    ├── models/
    │   ├── User.js
    │   ├── Restaurant.js
    │   └── MenuItem.js
    │
    ├── routes/
    │   ├── authRoutes.js
    │   ├── restaurantRoutes.js
    │   └── menuRoutes.js
    │
    ├── validators/
    │   ├── authValidator.js
    │   ├── restaurantValidator.js
    │   └── menuValidator.js
    │
    ├── utils/
    │   └── generateToken.js
    │
    ├── .env.example
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    └── server.js
