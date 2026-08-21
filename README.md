# 🍽️ Restaurant Management API

A RESTful backend API for managing **users, restaurants, and menu items** using Node.js and Express.js.

## 🚀 Live API

https://assignment-3-restaurant-management-api-2gik.onrender.com

## 🛠️ Technologies

* Node.js
* Express.js
* MongoDB
* JWT
* bcrypt
* Postman

## ✨ Features

* User Registration & Login
* JWT Authentication
* Password Hashing with bcrypt
* Restaurant CRUD Operations
* Menu Item CRUD Operations

## 📡 API Endpoints

### Authentication

| Method | Endpoint    | Description   |
| ------ | ----------- | ------------- |
| POST   | `/register` | Register user |
| POST   | `/login`    | Login user    |

### Restaurants

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| GET    | `/restaurants`     | Get restaurants   |
| POST   | `/restaurants`     | Add restaurant    |
| PUT    | `/restaurants/:id` | Update restaurant |
| DELETE | `/restaurants/:id` | Delete restaurant |

### Menu Items

| Method | Endpoint    | Description      |
| ------ | ----------- | ---------------- |
| GET    | `/menu`     | Get menu items   |
| POST   | `/menu`     | Add menu item    |
| PUT    | `/menu/:id` | Update menu item |
| DELETE | `/menu/:id` | Delete menu item |

## 🔐 Authentication

Protected routes require a JWT token:

```text
Authorization: Bearer <your-token>
```

## 🧪 Testing

The API can be tested using **Postman**.

### Test Flow

```text
Register → Login → Copy JWT Token → Add Bearer Token → Test Restaurant & Menu APIs
```

## ⚙️ Run Locally

```bash
npm install
node server.js
```

## 👨‍💻 Author

**Atharva** — BTech CSE Student
