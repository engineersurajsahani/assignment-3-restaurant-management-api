# Restaurant Management API

Assignment 3 RESTful API using Node.js, Express, MongoDB, Mongoose, bcryptjs and JWT.

## Requirements

- Node.js installed
- MongoDB local server OR MongoDB Atlas
- Postman for API testing

## 1. Install

```bash
npm install
```

## 2. Configure environment

Copy `.env.example` to `.env`.

For local MongoDB:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/restaurant_management
JWT_SECRET=my_super_secret_key
JWT_EXPIRES_IN=1d
```

For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

## 3. Start

Development:

```bash
npm run dev
```

Normal:

```bash
npm start
```

API:

`http://localhost:5000`

## Authentication

### Register

POST `/register`

```json
{
  "username": "pranav",
  "email": "pranav@example.com",
  "password": "12345678"
}
```

### Login

POST `/login`

```json
{
  "email": "pranav@example.com",
  "password": "12345678"
}
```

Copy the returned JWT and use it for protected routes:

```text
Authorization: Bearer YOUR_TOKEN
```

## Restaurant endpoints

| Method | Endpoint | Auth |
|---|---|---|
| GET | `/` | No |
| POST | `/register` | No |
| POST | `/login` | No |
| GET | `/restaurants` | No |
| GET | `/restaurants/:id` | No |
| POST | `/restaurants` | JWT |
| PUT | `/restaurants/:id` | JWT |
| DELETE | `/restaurants/:id` | JWT |
| GET | `/restaurants/:id/menu` | No |
| POST | `/restaurants/:id/menu` | JWT |
| PUT | `/menu/:id` | JWT |
| DELETE | `/menu/:id` | JWT |
| GET | `/restaurants/top` | No |

## Restaurant JSON

```json
{
  "name": "Spice Garden",
  "city": "Mumbai",
  "address": "Andheri West",
  "cuisine": "Indian",
  "rating": 4.5
}
```

## Menu item JSON

```json
{
  "name": "Paneer Tikka",
  "price": 280,
  "isAvailable": true
}
```

## Status codes

- 200: successful request
- 201: resource created
- 400: invalid/missing data
- 401: authentication required/invalid
- 404: resource not found
- 500: server error

## Suggested Postman order

1. POST `/register`
2. POST `/login`
3. Save the JWT token
4. GET `/restaurants`
5. POST `/restaurants` with Bearer token
6. GET `/restaurants/:id`
7. POST `/restaurants/:id/menu` with Bearer token
8. GET `/restaurants/:id/menu`
9. PUT `/restaurants/:id` with Bearer token
10. PUT `/menu/:id` with Bearer token
11. GET `/restaurants/top`
12. DELETE resources using Bearer token
