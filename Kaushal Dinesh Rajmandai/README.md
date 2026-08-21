# Restaurant Management API

**Author:** Kaushal Dinesh Rajmandai
**Roll No.:** 150096725111
**Programme:** B.Tech CSE, ITM Skills University

## Objective
Create a RESTful API to manage Restaurants, Menu Items, and User Authentication using Node.js, Express, JWT, Bcrypt, and MongoDB.

## Technologies Used
- Node.js + Express.js for backend
- bcryptjs for password hashing
- jsonwebtoken (JWT) for authentication
- MongoDB + Mongoose for data storage
- dotenv for environment variables

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /register | Register a new user |
| POST | /login | Login and generate JWT token |
| GET | / | Welcome route |
| GET | /restaurants | Get all restaurants |
| GET | /restaurants/:id | Get restaurant by ID |
| POST | /restaurants | Add a new restaurant (JWT required) |
| PUT | /restaurants/:id | Update restaurant (JWT required) |
| DELETE | /restaurants/:id | Delete restaurant (JWT required) |
| GET | /restaurants/:id/menu | Get menu items for a restaurant |
| POST | /restaurants/:id/menu | Add menu item (JWT required) |
| PUT | /menu/:id | Update menu item (JWT required) |
| DELETE | /menu/:id | Delete menu item (JWT required) |
| GET | /restaurants/top | Get top 5 rated restaurants |

## Live Deployment
Deployed on Render: https://restaurant-management-api-fdcq.onrender.com
