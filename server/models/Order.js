import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerAddress: { type: String, required: true },
  books: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
  totalAmount: { type: Number, required: true },
  orderDate: { type: Date, default: Date.now },
});

export const Order = mongoose.model('Order', orderSchema);