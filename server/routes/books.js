import express from "express"
import { Book } from "../models/Book.js";
const router = express.Router();

// Get featured books (only in stock)
router.get('/featured', async (req, res) => {
  try {
    const books = await Book.find({ featured: true, inStock: true });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single book
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router