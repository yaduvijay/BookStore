
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function BookDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const book = location.state?.item;

  if (!book) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-2xl font-bold">
          Book Not Found
        </h1>
        <button onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 my-10">

      <button
        onClick={() => navigate(-1)}
        className="bg-gray-800 text-white px-4 py-2 rounded mb-6"
      >
        ← Back
      </button>

      <div className="grid md:grid-cols-2 gap-10">

        <div>
          <img
            src={book.image}
            alt={book.name}
            className="w-full h-96 object-contain rounded-lg"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-4">
            {book.name}
          </h1>

          <p className="text-gray-500 mb-3">
            Author: {book.author}
          </p>

          <p className="text-lg mb-4">
            Category: {book.category}
          </p>

          <h2 className="text-2xl font-bold text-green-600 mb-4">
            ₹{book.price}
          </h2>

          <h3 className="text-xl font-semibold mb-2">
            Book Description
          </h3>

          <p className="text-gray-600 leading-7">
            {book.description || "No description available."}
          </p>

          <button
            className="bg-pink-500 text-white px-6 py-3 rounded-lg mt-6 hover:bg-pink-700"
            onClick={() => alert("Buy functionality coming soon!")}
          >
            Buy Now
          </button>

        </div>
      </div>
    </div>
  );
}
