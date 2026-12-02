
import React, { useState } from "react";
import banner from "./banner.jpg";

export default function Banner() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) return;

    console.log("User Email:", email);
    alert("Welcome to our BookStore!");

    setEmail("");
  };

  return (
    <section
      className="relative min-h-[85vh]
      pt-24 md:pt-28
      flex items-center overflow-hidden
      bg-gradient-to-br from-white via-pink-50 to-purple-50
      dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
    >
      {/* Background Decoration */}
      <div
        className="absolute -top-20 -right-20
        w-96 h-96 bg-pink-400/10
        rounded-full blur-3xl pointer-events-none"
      />

      <div
        className="absolute bottom-0 -left-20
        w-80 h-80 bg-purple-400/10
        rounded-full blur-3xl pointer-events-none"
      />

      {/* Main Container */}
      <div
        className="relative max-w-screen-2xl
        mx-auto w-full px-5 sm:px-8 md:px-12
        py-8 md:py-12"
      >
        <div
          className="grid md:grid-cols-2
          items-center gap-12 lg:gap-16"
        >
          {/* LEFT CONTENT */}
          <div className="space-y-7 text-center md:text-left">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2
              px-4 py-2 rounded-full
              bg-pink-100 dark:bg-pink-500/10
              text-pink-600 dark:text-pink-400
              text-xs font-bold uppercase tracking-widest"
            >
              <span
                className="w-2 h-2 bg-pink-600
                rounded-full animate-pulse"
              />
              Welcome to BookStore
            </div>

            {/* Heading */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl
              font-serif font-extrabold
              text-gray-900 dark:text-white
              leading-tight tracking-tight"
            >
              Hello, Welcome Here!

              <span
                className="block mt-2
                text-transparent bg-clip-text
                bg-gradient-to-r from-pink-600 to-purple-600"
              >
                Learn Something New Every Day.
              </span>
            </h1>

            {/* Description */}
            <p
              className="text-base sm:text-lg
              text-gray-600 dark:text-gray-400
              leading-8 max-w-xl mx-auto md:mx-0"
            >
              Discover a world of knowledge with our amazing
              book collection. Explore programming, technology,
              education and inspiring stories. Read more,
              learn more and grow every day.
            </p>

            {/* Email Form */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row
              gap-3 max-w-lg mx-auto md:mx-0"
            >
              <div
                className="flex items-center gap-3
                flex-1 px-4 py-3.5 rounded-xl
                bg-white dark:bg-slate-800
                border border-gray-200 dark:border-slate-700
                shadow-sm focus-within:border-pink-500
                transition-all duration-300"
              >
                <svg
                  className="w-5 h-5 text-pink-500 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect
                    width="20"
                    height="16"
                    x="2"
                    y="4"
                    rx="2"
                  />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-transparent outline-none
                  text-gray-800 dark:text-white
                  placeholder:text-gray-400 text-sm"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3.5 rounded-xl
                bg-gradient-to-r from-pink-600 to-pink-500
                text-white font-bold
                shadow-lg shadow-pink-500/20
                hover:from-pink-700 hover:to-pink-600
                hover:-translate-y-1
                active:scale-95
                transition-all duration-300"
              >
                Get Started →
              </button>
            </form>

            {/* Bottom Highlights */}
            <div
              className="flex flex-wrap justify-center
              md:justify-start gap-6 pt-3"
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">📚</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Quality Books
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xl">🎓</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Learn Everyday
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xl">💡</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Grow Your Skills
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center items-center">
            {/* Image Background */}
            <div
              className="absolute w-[85%] aspect-square
              rounded-full bg-gradient-to-br
              from-pink-200 to-purple-200
              dark:from-pink-500/10 dark:to-purple-500/10
              blur-2xl"
            />

            {/* Image Card */}
            <div
              className="relative w-full max-w-lg
              p-3 sm:p-5 rounded-3xl
              bg-white/70 dark:bg-slate-800/70
              border border-white dark:border-slate-700
              shadow-2xl shadow-pink-500/10
              backdrop-blur-sm"
            >
              <img
                src={banner}
                alt="Welcome to our BookStore"
                className="w-full h-auto max-h-[500px]
                object-contain rounded-2xl
                hover:scale-105
                transition-transform duration-700"
              />
            </div>

            {/* Floating Badge */}
            <div
              className="absolute -bottom-5 -left-2
              sm:left-0 md:-left-5
              bg-white dark:bg-slate-800
              border border-gray-100 dark:border-slate-700
              shadow-xl rounded-2xl
              px-5 py-4"
            >
              <p
                className="text-sm font-bold
                text-gray-900 dark:text-white"
              >
                Read. Learn. Grow.
              </p>

              <p className="text-xs text-pink-600 mt-1">
                Your learning journey starts here.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
