const mongoose = require("mongoose");

const PlantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: String,
  image: String
});

module.exports = mongoose.model("Plant", PlantSchema);
