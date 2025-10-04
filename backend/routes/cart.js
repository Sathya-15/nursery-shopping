const express = require("express");
const Cart = require("../models/Cart");
const router = express.Router();

// Get cart items
router.get("/", async (req, res) => {
  const cart = await Cart.find().populate("plantId");
  res.json(cart);
});

// Add item to cart
router.post("/", async (req, res) => {
  const { plantId, quantity } = req.body;
  const item = new Cart({ plantId, quantity });
  await item.save();
  res.status(201).json(item);
});

// Update cart item
router.put("/:id", async (req, res) => {
  const updated = await Cart.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// Delete from cart
router.delete("/:id", async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);
  res.json({ message: "Item removed" });
});

module.exports = router;
