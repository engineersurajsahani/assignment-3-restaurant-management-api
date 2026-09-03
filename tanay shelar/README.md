# Hotel Management API

A REST API built with Node.js, Express, and MongoDB for managing restaurants and their menus. Authentication uses JSON Web Tokens (JWT), and passwords are hashed with bcrypt.

## Features

- User registration and login
- JWT authentication
- Restaurant CRUD operations
- Top-rated restaurant listing
- Restaurant menu retrieval and menu item creation
- MongoDB persistence with Mongoose
- Request logging middleware

## Requirements

- Node.js 18 or newer
- MongoDB running locally or a MongoDB connection string
- npm

## Installation

```bash
npm install
```

Create a `.env` file in the project root:

```env
MONGO_URI=mongodb://127.0.0.1:27017/hotel-management
JWT_SECRET=replace-with-a-long-random-secret
```

Start the API:

```bash
node server.js
```

The server runs at `http://localhost:4000`.

## API Endpoints

### General

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| GET | `/` | No | Check that the API is running |

### Authentication

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| POST | `/register` | No | Register a user |
| POST | `/login` | No | Log in and receive a JWT |

Register request:

```json
{
  "username": "tanay",
  "email": "tanay@example.com",
  "password": "password123"
}
```

Login request:

```json
{
  "email": "tanay@example.com",
  "password": "password123"
}
```

A successful login returns a token. Include it on protected requests:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Restaurants

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| GET | `/restaurants` | No | Get all restaurants |
| GET | `/restaurants/top` | No | Get the five highest-rated restaurants |
| GET | `/restaurants/:id` | No | Get one restaurant |
| POST | `/restaurants` | JWT | Create a restaurant |
| PUT | `/restaurants/:id` | JWT | Update a restaurant |
| DELETE | `/restaurants/:id` | JWT | Delete a restaurant |
| GET | `/restaurants/:id/menu` | No | Get a restaurant menu |
| POST | `/restaurants/:id/menu` | JWT | Add a menu item |

Restaurant request:

```json
{
  "name": "The Garden Kitchen",
  "city": "Mumbai",
  "address": "12 Marine Drive",
  "cuisine": "Indian",
  "rating": 4.5,
  "menu": []
}
```

Menu item request:

```json
{
  "name": "Paneer Tikka",
  "price": 250,
  "isAvailable": true
}
```

The `price` value must be a number greater than or equal to zero.

## Example Requests

Register and log in:

```bash
curl -X POST http://localhost:4000/register \\
  -H "Content-Type: application/json" \\
  -d '{"username":"tanay","email":"tanay@example.com","password":"password123"}'

curl -X POST http://localhost:4000/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"tanay@example.com","password":"password123"}'
```

Create a restaurant using the returned token:

```bash
curl -X POST http://localhost:4000/restaurants \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -d '{"name":"The Garden Kitchen","city":"Mumbai","address":"12 Marine Drive","cuisine":"Indian","rating":4.5,"menu":[]}'
```

## Project Structure

```text
.
├── config/db.js                 # MongoDB connection
├── middleware/authmiddleware.js # JWT authentication
├── middleware/logger.js          # Request logger
├── models/user.js                # User schema
├── models/module.js              # Restaurant and menu schemas
├── router/authrouter.js          # Registration and login routes
├── router/restaurantRouter.js    # Restaurant and menu routes
├── server.js                     # Express application entry point
└── package.json
```

## Notes

- The API expects JSON request bodies.
- Restaurant ratings must be between `0` and `5`.
- Menu item prices must be zero or greater.
- Do not commit `.env` files or production secrets.

## Testing

No automated tests are currently configured. Run the API with `node server.js` and verify requests using curl, Postman, or another API client.

live link-https://tanay-shelar-assignment-3-restaurant.onrender.com