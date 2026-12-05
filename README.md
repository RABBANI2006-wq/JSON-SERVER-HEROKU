# 🛒 Orbit Mart – Online Shopping Application

**Orbit Mart** is a modern online shopping web application built using the MERN stack and JavaScript technologies. It provides an interactive shopping experience where users can explore products, search by name, filter by category, add products to their cart, and place orders. The application also includes an interactive 3D landing section and a chatbot that helps users find products and understand shopping-related information.

## 🚀 Project Overview

Orbit Mart is designed to make online shopping simple and engaging through a responsive interface and interactive features. It combines React-based frontend development with an Express backend, JSON Server for product and order data, and optional MongoDB integration for storing orders.

## ✨ Features

- **Product Listing:** Displays available products with names, descriptions, prices, and categories.
- **Product Search:** Search for products by their names.
- **Category Filtering:** Filter products based on different categories.
- **Shopping Cart:** Add products, manage cart items, and view the total price.
- **Order Placement:** Place orders and generate an order reference.
- **AI-Style Shopping Chatbot:** A rule-based chatbot that responds to product searches, delivery, payment, and return-related questions.
- **3D Interactive Hero Section:** Displays animated 3D objects using React Three Fiber.
- **Interactive Product Cards:** Includes mouse-based 3D tilt effects.
- **MongoDB Integration:** Supports optional MongoDB storage for orders.
- **Deployment Support:** Configured for Heroku deployment.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application functionality |
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive design |
| Node.js | Backend runtime environment |
| Express.js | REST API and server development |
| JSON Server | Product and local order data management |
| MongoDB | Optional order storage |
| Mongoose | MongoDB integration |
| React Three Fiber | 3D graphics |
| Three.js | 3D rendering |
| Git & GitHub | Version control and project hosting |
| Heroku | Deployment platform |

## 📂 Project Structure

```text
online-shopping-mern/
│
├── client/
│   ├── public/
│   │   └── index.html
│   │
│   └── src/
│       ├── App.jsx
│       ├── index.js
│       └── styles.css
│
├── server/
│   └── index.js
│
├── db.json
├── package.json
├── Procfile
├── .env.example
└── README.md
```

## ⚙️ How It Works

1. The React frontend displays products retrieved from the backend API.
2. Users can search for products and filter them by category.
3. Selected products can be added to the shopping cart.
4. The cart calculates the total amount based on product prices and quantities.
5. When users place an order, the Express backend processes the checkout request.
6. Orders are stored in MongoDB when configured, otherwise the application uses JSON Server storage.
7. The chatbot processes user questions and provides product suggestions and shopping information.

## 💬 Chatbot Functionality

The application includes a rule-based shopping assistant that helps users with:

- Product recommendations.
- Product searches based on categories.
- Product price filtering.
- Delivery information.
- Return and refund information.
- Payment-related questions.

## 🔧 Installation and Setup

**Prerequisites**

- Node.js
- npm
- Git

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Navigate to the project folder**

```bash
cd online-shopping-mern
```

**Step 3: Install backend dependencies**

```bash
npm install
```

**Step 4: Install frontend dependencies**

```bash
npm install --prefix client
```

**Step 5: Start the application**

```bash
npm run dev
```

**Step 6: Open the application**

```text
Frontend: http://localhost:3000
Backend:  http://localhost:5000
```

## 🗄️ Database Configuration

The project supports two storage approaches for orders:

**JSON Server:** Used as the default local data storage through `db.json`.

**MongoDB:** Optional database integration using Mongoose. Configure the MongoDB connection string in your `.env` file.

Example:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

## ☁️ Deployment

The application includes a Heroku `Procfile` and a `heroku-postbuild` script for deployment.

General deployment steps:

```bash
heroku create
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

For permanent order storage in production, configure MongoDB Atlas through the `MONGO_URI` environment variable.

## 🎯 Project Objectives

- Develop a functional online shopping platform.
- Understand frontend and backend integration.
- Implement product searching and category filtering.
- Manage shopping cart operations and order placement.
- Work with REST APIs and database integration.
- Explore interactive 3D elements in web development.
- Implement a chatbot for basic shopping assistance.

## 📈 Future Enhancements

- User registration and authentication.
- Secure online payment gateway integration.
- Product ratings and reviews.
- Admin dashboard for product management.
- Order tracking and order history.
- Advanced chatbot with AI integration.

## 👨‍💻 Developer

**Shaik Shane Rabbani**

Computer Science Engineering Student | Software Developer

GitHub: [RABBANI2006-wq](https://github.com/RABBANI2006-wq)

---

⭐ If you find this project interesting, consider giving the repository a star!
