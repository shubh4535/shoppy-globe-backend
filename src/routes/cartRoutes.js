const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

const {
  addToCart,
  updateCart,
  removeFromCart,
} = require("../controllers/cartController");

router.post("/cart", authMiddleware, addToCart);
router.put("/cart", authMiddleware, updateCart);
router.delete("/cart", authMiddleware, removeFromCart);

module.exports = router;
