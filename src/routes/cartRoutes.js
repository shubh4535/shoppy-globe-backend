const express = require("express");
const router = express.Router();

const {
  addToCart,
  updateCart,
  removeFromCart,
} = require("../controllers/cartController");

router.post("/cart", addToCart);
router.put("/cart", updateCart);
router.delete("/cart", removeFromCart);

module.exports = router;
