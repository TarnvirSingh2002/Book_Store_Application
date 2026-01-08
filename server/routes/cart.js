// routes/cart.js
import express from 'express';
import {Book} from '../models/Book.js';
import {Order} from '../models/Order.js';

const router = express.Router();

// POST /api/cart/checkout - Confirm order and hide purchased books
router.post('/checkout', async (req, res) => {
  const { cart, customer } = req.body;

  // cart: array of book objects (or just IDs) from frontend
  // customer: { name, email, address }

  if (!cart || cart.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  if (!customer?.name || !customer?.email || !customer?.address) {
    return res.status(400).json({ message: 'Customer details are required' });
  }

  try {
    // Extract book IDs
    const bookIds = cart.map(item => item._id || item);

    // Calculate total
    const books = await Book.find({ _id: { $in: bookIds } });
    const totalAmount = books.reduce((sum, book) => sum + book.price, 0);

    // Create order
    const order = new Order({
      customerName: customer.name,
      customerEmail: customer.email,
      customerAddress: customer.address,
      books: bookIds,
      totalAmount,
    });
    await order.save();

    // Hide purchased books from homepage (set inStock = false)
    await Book.updateMany(
      { _id: { $in: bookIds } },
      { $set: { inStock: false } }
    );

    res.json({ message: 'Order placed successfully!', order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error processing order' });
  }
});

export default router;