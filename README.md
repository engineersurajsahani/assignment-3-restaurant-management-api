# Restaurant Management API

🚀 **Live Deployment Links:**
- **Render:** [https://samarth-assignment-3-restaurant-management-api.onrender.com](https://samarth-assignment-3-restaurant-management-api.onrender.com)
- **Vercel:** [https://samarth-assignment-3-restaurant-management-api.vercel.app](https://samarth-assignment-3-restaurant-management-api.vercel.app)

---

- **Name:** Samarth Navale
- **Roll No:** 150096725148
- **Cohort:** Sam Altman

---

A restaurant management REST API built with Express 5 and MongoDB, featuring JWT authentication on write routes. Restaurants own menu items through a foreign key association (`restaurantId`).

## Tech Stack

- **Framework:** Express 5
- **Database:** MongoDB via Mongoose
- **Authentication:** JSON Web Tokens (`jsonwebtoken`) & `bcryptjs` for password hashing
- **Configuration:** `dotenv`

## Project Structure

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
├── .env.example
├── render.yaml
├── vercel.json
├── package.json
└── server.js
```

## Quick Start (Local Setup)

1. **Navigate to project folder:**
   ```bash
   cd Samarth_Navale_150096725148
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create `.env` based on `.env.example`:
   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/restaurantDB
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES_IN=1h
   ```

4. **Run the server:**
   - Development mode: `npm run dev`
   - Production mode: `npm start`

Server will be running at `http://localhost:3000`.

## Environment Variables

| Variable | Notes |
|---|---|
| `PORT` | Port the server listens on (default: `3000`) |
| `MONGO_URI` | MongoDB connection URI string |
| `JWT_SECRET` | Secret key used for signing JWT tokens |
| `JWT_EXPIRES_IN` | JWT lifetime (e.g. `1h`, `7d`) |

## Data Models

### User Schema (`models/Users.js`)
| Field | Type | Rules |
|---|---|---|
| `username` | String | Required, Unique |
| `email` | String | Required, Unique |
| `password` | String | Required, Hashed via bcrypt |

### Restaurant Schema (`models/Restaurants.js`)
| Field | Type | Rules |
|---|---|---|
| `name` | String | Required |
| `city` | String | Required |
| `address` | String | Required |
| `cuisine` | String | Required |
| `rating` | Number | Required (0 to 5) |

### MenuItem Schema (`models/MenuItems.js`)
| Field | Type | Rules |
|---|---|---|
| `restaurantId` | ObjectId | Required, FK referencing `Restaurants` |
| `name` | String | Required |
| `price` | Number | Required, non-negative |
| `isAvailable` | Boolean | Default `true` |

*(Deleting a restaurant automatically deletes all associated menu items).*

## Authentication

Register a user and log in to receive a JWT token. Send the token in protected endpoint headers:

```http
Authorization: Bearer <token>
```

Missing, invalid, or expired tokens will receive a `401 Unauthorized` response.

## API Endpoints

### 🔑 Authentication Routes
| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/register` | No | Register a new user |
| `POST` | `/login` | No | Login and obtain JWT token |

### 🍽️ Restaurant Routes
| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/restaurants` | No | List all restaurants |
| `GET` | `/restaurants/top` | No | Get top 5 rated restaurants |
| `GET` | `/restaurants/:id` | No | Get single restaurant by ID |
| `POST` | `/restaurants` | Yes | Create a new restaurant |
| `PUT` | `/restaurants/:id` | Yes | Update a restaurant |
| `DELETE` | `/restaurants/:id` | Yes | Delete a restaurant & its menu items |

### 📋 Menu Routes
| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/restaurants/:id/menu` | No | List menu items for a restaurant |
| `POST` | `/restaurants/:id/menu` | Yes | Add menu item to a restaurant |
| `PUT` | `/menu/:id` | Yes | Update menu item details |
| `DELETE` | `/menu/:id` | Yes | Remove menu item |

## HTTP Status Codes

| Code | Meaning |
|---|---|
| `200` | OK (Successful fetch, update, or deletion) |
| `201` | Created (Resource successfully created) |
| `400` | Bad Request (Missing/invalid parameters) |
| `401` | Unauthorized (Missing or invalid JWT token) |
| `404` | Not Found (Resource or route not found) |
| `500` | Internal Server Error |
