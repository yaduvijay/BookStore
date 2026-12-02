
import React from "react";
import Navbar from "./Navbar";

export default function About() {
  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-28 md:pt-32 pb-16 px-5">

      {/* Hero Section */}
      <div className="bg-pink-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About Our BookStore
        </h1>
        <p className="text-lg max-w-2xl mx-auto">
          Discover knowledge, explore stories and build your future
          with our amazing collection of books.
        </p>
      </div>

      {/* About Content */}
      <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66"
              alt="Library"
              className="rounded-2xl shadow-xl w-full h-80 object-cover"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-pink-600 mb-5">
              Who We Are
            </h2>

            <p className="text-gray-600 dark:text-gray-300 leading-7 mb-4">
              Welcome to our BookStore! We believe that books are
              the best source of knowledge, creativity and inspiration.
            </p>

            <p className="text-gray-600 dark:text-gray-300 leading-7">
              Our goal is to make reading easy and accessible for
              everyone. Explore programming, technology, education,
              fiction and many other categories.
            </p>
          </div>

        </div>

        {/* Mission and Vision */}
        <div className="grid md:grid-cols-2 gap-8 mt-20">

          <div className="p-8 rounded-xl shadow-lg border dark:border-slate-700">
            <h2 className="text-2xl font-bold text-pink-600 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-7">
              To provide quality books and learning resources
              that help readers improve their knowledge and skills.
            </p>
          </div>

          <div className="p-8 rounded-xl shadow-lg border dark:border-slate-700">
            <h2 className="text-2xl font-bold text-pink-600 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-7">
              To create a community where everyone can discover
              the joy of reading and lifelong learning.
            </p>
          </div>

        </div>

        {/* Why Choose Us */}
        <div className="text-center mt-20">
          <h2 className="text-3xl font-bold mb-10 dark:text-white">
            Why Choose Us?
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

            {[
              ["📚", "Large Collection", "Explore books from different categories."],
              ["💰", "Affordable Books", "Find books at reasonable prices."],
              ["🎓", "Learn & Grow", "Improve your knowledge and skills."]
            ].map((item, index) => (
              <div key={index} className="p-6 rounded-xl shadow-md border dark:border-slate-700">
                <div className="text-4xl mb-4">{item[0]}</div>
                <h3 className="font-bold text-xl mb-2 dark:text-white">
                  {item[1]}
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  {item[2]}
                </p>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
    </>
  );
}
