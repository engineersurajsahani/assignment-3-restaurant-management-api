# Restaurant Management API

Assignment 3 — Samarth Navale, Roll no: 150096725148

A restaurant management REST API built with Express and MongoDB, with JWT authentication on all write routes. Restaurants own menu items through a foreign key.

## Tech stack

- Express 5
- MongoDB via Mongoose
- jsonwebtoken for auth tokens
- bcryptjs for password hashing
- dotenv for config

## Project structure

```
Samarth_Navale_150096725148/
├── config/
│   └── db.js
├── models/
│   ├── Users.js
│   ├── Restaurants.js
│   └── MenuItems.js
├── controllers/
│   ├── authController.js
│   ├── restaurantController.js
│   └── menuController.js
├── routes/
│   ├── authRoutes.js
│   ├── restaurantRoutes.js
│   └── menuRoutes.js
├── middleware/
│   ├── auth.js
│   └── logger.js
├── .env
└── server.js
```

## Setup

Requires Node.js and MongoDB connection URI configured in `.env`.

```bash
npm install
npm start          # or: npm run dev
```

Server runs at `http://localhost:3000`.

### Environment variables

| Variable | Notes |
|---|---|
| `PORT` | port the server listens on, defaults to `3000` |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | secret used to sign tokens |
| `JWT_EXPIRES_IN` | token lifetime, e.g. `1h` |

## Data models

**User**

| Field | Type | Notes |
|---|---|---|
| `username` | String | required, unique |
| `email` | String | required, unique |
| `password` | String | required, bcrypt hashed |

**Restaurant**

| Field | Type | Notes |
|---|---|---|
| `name` | String | required |
| `city` | String | required |
| `address` | String | required |
| `cuisine` | String | required |
| `rating` | Number | required, 0 to 5 |

**MenuItem**

| Field | Type | Notes |
|---|---|---|
| `restaurantId` | ObjectId | required, foreign key referencing `Restaurants` |
| `name` | String | required |
| `price` | Number | required, cannot be negative |
| `isAvailable` | Boolean | defaults to `true` |

Both schemas use `{ timestamps: true }`. Deleting a restaurant also deletes its menu items.

## Authentication

Register, then log in to get a token. Send it on protected routes as:

```
Authorization: Bearer <token>
```

A missing, invalid or expired token returns `401`.

## Endpoints

**Auth**

| Method | Route | Token | Description |
|---|---|---|---|
| POST | `/register` | no | create an account |
| POST | `/login` | no | log in, returns a JWT |

**Restaurants**

| Method | Route | Token | Description |
|---|---|---|---|
| GET | `/restaurants` | no | list all restaurants |
| GET | `/restaurants/top` | no | top 5 restaurants by rating |
| GET | `/restaurants/:id` | no | get one restaurant |
| POST | `/restaurants` | yes | create a restaurant |
| PUT | `/restaurants/:id` | yes | update a restaurant |
| DELETE | `/restaurants/:id` | yes | delete a restaurant and its menu items |

**Menu**

| Method | Route | Token | Description |
|---|---|---|---|
| GET | `/restaurants/:id/menu` | no | list a restaurant's menu items |
| POST | `/restaurants/:id/menu` | yes | add a menu item to a restaurant |
| PUT | `/menu/:id` | yes | update a menu item |
| DELETE | `/menu/:id` | yes | delete a menu item |

## Status codes

| Code | When |
|---|---|
| 200 | successful read, update or delete |
| 201 | resource created |
| 400 | missing or invalid field, or a malformed id |
| 401 | bad credentials, or a missing/invalid/expired token |
| 404 | resource not found, or unknown route |
| 500 | server error |
