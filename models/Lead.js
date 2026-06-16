const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  productId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true 
  },
  status: { 
    type: String, 
    default: 'New' // Your friend can track who he has contacted
  }
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);