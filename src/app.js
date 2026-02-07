const express = require("express");
const productRoutes = require("./routes/productRoutes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api", productRoutes);

//Test route
app.get("/",(req,res) => {
    res.json({ message: "ShoppyGlobe App running"});
});

module.exports = app;
