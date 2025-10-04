const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
  plantId: { type: mongoose.Schema.Types.ObjectId, ref: "Plant" },
  quantity: { type: Number, default: 1 }
});

module.exports = mongoose.model("Cart", CartSchema);
