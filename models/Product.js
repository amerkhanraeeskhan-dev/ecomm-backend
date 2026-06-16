const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { 
    type: String, 
    required: true, 
    enum: ['perfume', 'shoes', 'watches'] // Keeps tabs strictly categorized
  },
  description: { type: String },
  sizes: [{ type: String }], // e.g., ["8", "9", "10"] or ["50ml", "100ml"]
  price: { type: Number, required: true },
  discountPrice: { type: Number },
  imageUrl: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);