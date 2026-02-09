const express = require("express");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api", productRoutes);
app.use("/api", cartRoutes);
app.use("/api", authRoutes);

//Test route
app.get("/",(req,res) => {
    res.json({ message: "ShoppyGlobe App running"});
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route Not Found" });
});

module.exports = app;
