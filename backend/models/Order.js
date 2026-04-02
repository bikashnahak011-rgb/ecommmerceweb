const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  service: { type: String, required: true },
  plan: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  status: { type: String, default: 'Pending', enum: ['Pending', 'In Progress', 'Preview Sent', 'Paid', 'Delivered'] },
  paymentStatus: { type: String, default: 'Unpaid', enum: ['Unpaid', 'Paid'] },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
