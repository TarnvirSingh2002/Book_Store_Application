// seed.js
import { connectDB } from './db.js';
import {Book} from './models/Book.js';


const sampleBooks = [
  {
    title: "The Great Gatsby",
    description: "A classic American novel about love, wealth, and the Jazz Age.",
    price: 10.99,
    imageUrl: "https://via.placeholder.com/400x600?text=Great+Gatsby",
  },
  {
    title: "1984",
    description: "George Orwell's dystopian masterpiece about totalitarianism.",
    price: 8.99,
    imageUrl: "https://via.placeholder.com/400x600?text=1984",
  },
  {
    title: "To Kill a Mockingbird",
    description: "A powerful story of racial injustice and moral growth.",
    price: 12.99,
    imageUrl: "https://via.placeholder.com/400x600?text=Mockingbird",
  },
];

const seedDB = async () => {
  await connectDB();
  await Book.deleteMany({});
  await Book.insertMany(sampleBooks);
  console.log('Sample books added!');
  process.exit();
};

seedDB();