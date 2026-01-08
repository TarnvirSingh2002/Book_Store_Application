import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchBookById } from "../api";
import { useCart } from "../CartContext";
import { ShoppingCart, Loader2, Star } from "lucide-react";

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchBookById(id)
      .then((data) => {
        setBook(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  /* 🔄 Loading */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
        <Loader2 className="w-12 h-12 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg text-gray-500">
        Book not found.
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          
          {/* 📘 Image */}
          <div className="relative group">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 blur opacity-30 group-hover:opacity-50 transition" />
            <img
              src={book.imageUrl}
              alt={book.title}
              className="relative w-full max-h-[620px] object-cover rounded-3xl shadow-2xl"
            />
          </div>

          {/* 📖 Details */}
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-white/40">
            
            {/* Title */}
            <h1 className="text-4xl font-extrabold text-indigo-900 leading-tight">
              {book.title}
            </h1>

            {/* Rating (this is fake but we can add into the DB also) */}
            <div className="flex items-center gap-1 mt-3 text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400" />
              ))}
              <span className="ml-2 text-sm text-gray-600">(4.9 / 5)</span>
            </div>

            {/* Divider */}
            <div className="my-6 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

            {/* Description */}
            <p className="text-gray-700 leading-relaxed text-lg">
              {book.description}
            </p>

            {/* Price */}
            <div className="mt-8 flex items-center gap-4">
              <span className="text-4xl font-extrabold bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-transparent">
                ${book.price.toFixed(2)}
              </span>
              <span className="px-4 py-1 text-sm rounded-full bg-green-100 text-green-700 font-medium">
                In Stock
              </span>
            </div>

            {/* CTA */}
            <button
              onClick={() => {
                addToCart(book);
                alert(`${book.title} added to cart!`);
              }}
              className="mt-10 inline-flex items-center gap-4 px-10 py-4 rounded-full
                bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600
                text-white font-semibold text-lg shadow-xl
                hover:scale-105 hover:shadow-2xl active:scale-95 transition-all"
            >
              <ShoppingCart className="w-6 h-6" />
              Add to Cart
            </button>

            {/* Trust line */}
            <p className="mt-4 text-sm text-gray-500">
              ✔ Easy returns • ✔ Fast delivery
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookDetails;
