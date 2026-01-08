import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  featured: { type: Boolean, default: true },
  inStock: { type: Boolean, default: true },
});

export const Book = mongoose.model('Book', bookSchema);