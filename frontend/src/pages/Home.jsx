import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchFeaturedBooks } from "../api";

const Home = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchFeaturedBooks().then(setBooks);
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      
      {/* Heading */}
      <h2 className="text-3xl font-bold text-indigo-900 mb-10">
        Featured Books
      </h2>

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {books.map((book) => (
          <Link
            to={`/book/${book._id}`}
            key={book._id}
            className="group no-underline"
          >
            <div className="relative bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg overflow-hidden border border-white/40 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-30 blur transition" />

              {/* Image */}
              <img
                src={book.imageUrl}
                alt={book.title}
                className="relative w-full h-80 object-cover"
              />

              {/* Content */}
              <div className="relative p-6">
                <h3 className="text-xl font-semibold text-indigo-900 mb-2">
                  {book.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {book.description.substring(0, 100)}...
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                    ${book.price}
                  </span>

                  <span className="text-sm font-medium text-indigo-600 group-hover:text-pink-500 transition">
                    View Details →
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Home;
