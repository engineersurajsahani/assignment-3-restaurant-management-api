# Restaurant Management API
Deployment LINK : https://restaurant-management-api-kebt.onrender.com/Users
A RESTful API built using Node.js, Express.js, MongoDB, Mongoose, JWT authentication, and bcryptjs. The API allows users to register and log in, manage restaurants, and manage restaurant menu items.

## Features

- User Registration
- User Login
- Password Hashing using bcryptjs
- JWT Authentication
- Add Restaurant
- Get All Restaurants
- Get Restaurant by ID
- Get Top 5 Restaurants Based on Rating
- Update Restaurant
- Delete Restaurant
- Add Menu Items
- Get Restaurant Menu
- Update Menu Items
- Delete Menu Items
- Protected Routes using JWT

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
restaurantapi/
│
├── config/
│   └── db.js
│
├── middleware/
│   └── authmiddleware.js
│
├── models/
│   ├── user.js
│   ├── restaurant.js
│   └── menu.js
│
├── router/
│   ├── UsersRouter.js
│   ├── RestaurantRouter.js
│   └── MenuRouter.js
│
├── server.js
├── package.json
└── README.md




POST /users/register
POST /users/login
GET  /restaurants
POST /restaurants
GET  /restaurants/top
PUT  /restaurants/:id
DELETE /restaurants/:id
GET  /restaurants/:id/menu
POST /restaurants/:id/menu
PUT  /menu/:id
DELETE /menu/:id
