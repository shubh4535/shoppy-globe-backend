const express = require("express");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api", productRoutes);
app.use("/api", cartRoutes);

//Test route
app.get("/",(req,res) => {
    res.json({ message: "ShoppyGlobe App running"});
});

module.exports = app;
