# Restaurant Management API

A RESTful API for managing restaurants, their menus, and user authentication. Built with Node.js, Express, and MongoDB.

## Features

- **User Authentication:** Secure registration and login using JWT (JSON Web Tokens) and bcrypt for password hashing.
- **Restaurant Management:** Create, read, update, and delete (CRUD) operations for restaurants.
- **Menu Management:** Add, retrieve, update, and delete menu items for specific restaurants.
- **Top Restaurants:** Retrieve a list of top-rated restaurants.
- **Protected Routes:** Certain routes (like creating/updating restaurants or menus) require a valid JWT for access.

## Technologies Used

- **Node.js** & **Express.js** for the backend server.
- **MongoDB** & **Mongoose** for database and object modeling.
- **JWT (jsonwebtoken)** for secure authentication.
- **bcryptjs** for hashing passwords.
- **dotenv** for managing environment variables.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/) account or local instance

### Installation

1. Clone the repository or download the source code.
2. Navigate into the project directory:
   ```bash
   cd "RESTAURANT MANAGEMENT API"
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the root directory and add the following environment variables:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```
5. Start the development server:
   ```bash
   npm run dev
   # or
   node server.js
   ```

## API Endpoints

### Authentication

- `POST /register` - Register a new user (requires `username`, `email`, `password`)
- `POST /login` - Login and receive a JWT (requires `email`, `password`)

### Restaurants

- `GET /restaurants` - Retrieve all restaurants
- `GET /restaurants/top` - Retrieve top 5 restaurants sorted by rating
- `GET /restaurants/:id` - Retrieve a specific restaurant by ID
- `POST /restaurants` - Create a new restaurant (Requires Auth)
- `PUT /restaurants/:id` - Update a restaurant by ID (Requires Auth)
- `DELETE /restaurants/:id` - Delete a restaurant by ID (Requires Auth)

### Menu

- `GET /restaurants/:id/menu` - Retrieve all menu items for a specific restaurant
- `POST /restaurants/:id/menu` - Add a menu item to a specific restaurant (Requires Auth)
- `PUT /menu/:id` - Update a menu item by ID (Requires Auth)
- `DELETE /menu/:id` - Delete a menu item by ID (Requires Auth)

### Other

- `GET /` - Welcome message
- `GET /test` - Test API route
- `GET /protected` - Test protected route (Requires Auth)

## License

ISC License
