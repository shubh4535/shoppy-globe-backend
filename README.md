# 🛒 ShoppyGlobe Backend API

## 📌 Project Overview

This project is the backend API for the **ShoppyGlobe eCommerce Application** built using:

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

It provides REST APIs for:

* Product management
* Cart management
* User authentication (Register & Login)
* Protected routes using JWT

---

# 🚀 Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JSON Web Token (JWT)
* bcryptjs
* Thunder Client (API Testing)

---

# 📁 Project Structure

```pgsql
shopitlow-backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── productController.js
│   ├── cartController.js
│   └── authController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── Product.js
│   ├── Cart.js
│   └── User.js
│
├── routes/
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   └── authRoutes.js
│
├── .env
├── app.js
├── server.js
└── package.json
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/<your-username>/shopitlow-backend.git
cd shopitlow-backend
```

## 2️⃣ Install Dependencies

```bash
npm install
```

## 3️⃣ Create .env File

Create a `.env` file in the root folder and add:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Example Mongo URI (MongoDB Atlas):

```
mongodb+srv://username:password@cluster.mongodb.net/shopitlow
```

## 4️⃣ Run the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Server runs at:

```
http://localhost:5000
```

---

# 📦 MongoDB Collections

## 1️⃣ users

* name
* email
* password (hashed)

## 2️⃣ products

* name
* price
* description
* stock

## 3️⃣ carts

* user (reference to User)
* items:

  * product (reference to Product)
  * quantity

---

# 📚 API Endpoints

## 🔐 Authentication Routes

### ➤ Register User

POST `/api/register`

Request Body:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "123456"
}
```

---

### ➤ Login User

POST `/api/login`

Request Body:

```json
{
  "email": "test@example.com",
  "password": "123456"
}
```

Response:

```json
{
  "token": "JWT_TOKEN"
}
```

---

## 🛍 Product Routes

### ➤ Get All Products

GET `/api/products`

### ➤ Get Single Product

GET `/api/products/:id`

---

## 🛒 Cart Routes (Protected)

⚠️ Requires Authorization Header:

```
Authorization: Bearer <token>
```

### ➤ Add to Cart

POST `/api/cart`

```json
{
  "productId": "PRODUCT_ID",
  "quantity": 2
}
```

### ➤ Update Cart Item

PUT `/api/cart`

```json
{
  "productId": "PRODUCT_ID",
  "quantity": 5
}
```

### ➤ Remove from Cart

DELETE `/api/cart`

```json
{
  "productId": "PRODUCT_ID"
}
```

---

# 🧪 API Testing

All APIs were tested using **Thunder Client** in VS Code.

Tested APIs:

* User Registration
* User Login
* Get All Products
* Get Single Product
* Add to Cart
* Update Cart
* Delete Cart Item

📂 Screenshots of all API tests are included in:

```
/screenshots
```

---

# 🛡 Authentication & Authorization

* Passwords are hashed using bcrypt.
* JWT token is generated on login.
* Cart routes are protected using middleware.
* Only authenticated users can access cart APIs.

---

# ❗ Error Handling & Validation

* Validates product existence before adding to cart.
* Handles invalid product IDs.
* Handles unauthorized access.
* Returns proper HTTP status codes:

  * 200 OK
  * 201 Created
  * 400 Bad Request
  * 401 Unauthorized
  * 404 Not Found
  * 500 Server Error

---

# ✅ Submission Checklist

✔ API runs without errors
✔ MongoDB integration completed
✔ JWT authentication implemented
✔ Cart routes protected
✔ Thunder Client testing completed
✔ Proper comments added in code
✔ node_modules excluded from GitHub
✔ .env excluded from GitHub

---

# 👨‍💻 Author

**Shubham Singh**
Node.js & Express Backend Development Project

---

# 📜 License

This project is developed for educational purposes.

All dependencies used are open-source.
