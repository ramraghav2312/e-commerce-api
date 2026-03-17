# 🛒 E-Commerce REST API

A fully functional RESTful E-Commerce API built with **Node.js**, **Express**, and **MongoDB**. It supports user authentication, product management, shopping cart, and order processing with role-based access control.

---

## 🚀 Features

- JWT-based Authentication & Authorization
- Role-based Access Control (Admin / User)
- Product CRUD (Admin only for write operations)
- Shopping Cart (Add, Update, Remove items)
- Order Placement with stock management
- Password hashing with bcryptjs
- MongoDB with Mongoose ODM

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | Web Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcryptjs | Password Hashing |
| dotenv | Environment Variables |

---

## 📁 Project Structure

```
├── server.js               # Entry point
├── src/
│   ├── app.js              # Express app setup
│   ├── config/
│   │   └── db.js           # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   └── routes/
│       ├── authRoutes.js
│       ├── productRoutes.js
│       ├── cartRoutes.js
│       └── orderRoutes.js
├── .env.example
└── package.json
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/ecommerce-api.git
cd ecommerce-api
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```
Then fill in your values in `.env`:
```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

4. **Run the server**
```bash
# Development
npm run dev

# Production
npm start
```

Server will start at `http://localhost:5000`

---

## 📡 API Endpoints

### 🔐 Auth Routes — `/api/auth`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login and get JWT token |
| GET | `/api/auth/profile` | Protected | Get logged-in user profile |

### 📦 Product Routes — `/api/products`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/products` | Public | Get all products |
| GET | `/api/products/:id` | Public | Get single product |
| POST | `/api/products` | Admin | Create a product |
| PUT | `/api/products/:id` | Admin | Update a product |
| DELETE | `/api/products/:id` | Admin | Delete a product |

### 🛒 Cart Routes — `/api/cart`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/cart` | Protected | Get user's cart |
| POST | `/api/cart` | Protected | Add item to cart |
| PUT | `/api/cart/:productId` | Protected | Update item quantity |
| DELETE | `/api/cart/:productId` | Protected | Remove item from cart |

### 📋 Order Routes — `/api/orders`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/orders` | Protected | Place an order from cart |
| GET | `/api/orders/my` | Protected | Get logged-in user's orders |
| GET | `/api/orders/:id` | Protected | Get order by ID |
| GET | `/api/orders` | Admin | Get all orders |
| PUT | `/api/orders/:id` | Admin | Update order status |

---

## 🔑 Authentication

This API uses **JWT (JSON Web Tokens)**. After login, include the token in the `Authorization` header for protected routes:

```
Authorization: Bearer <your_token>
```

---

## 📝 Sample Requests

### Register
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Add to Cart
```json
POST /api/cart
Authorization: Bearer <token>
{
  "productId": "64f1a2b3c4d5e6f7a8b9c0d1",
  "quantity": 2
}
```

---

## 👤 Roles

| Role | Permissions |
|---|---|
| `user` | Browse products, manage own cart, place & view own orders |
| `admin` | All user permissions + manage products, view all orders, update order status |

---

## 📄 License

This project is licensed under the ISC License.
