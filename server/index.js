// server.js
import express from 'express';
import cors from 'cors';
import bookRoutes from './routes/books.js';
import cartRoutes from './routes/cart.js';
import { connectDB } from './db.js';


const app = express();

connectDB()

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/books', bookRoutes);
app.use('/api/cart', cartRoutes);

// for testing 
app.get('/', (req, res) => {
  res.send('Bookstore Backend API is running!');
});

  app.listen(5000, () => {
    console.log(`Server running on port ${5000}`);
  });