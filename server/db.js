import mongoose from "mongoose";
export const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/bookstore');
    console.log('MongoDB Connected');
  } catch (err) {
    console.error(err);
  }
};