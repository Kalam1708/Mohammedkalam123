const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  productId: { type: Number, unique: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: String,
  rating: Number,
  reviews: Number,
  description: String,
  stock: Number
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
