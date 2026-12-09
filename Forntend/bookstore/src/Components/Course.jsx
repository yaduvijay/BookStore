
import React, { useEffect, useState } from 'react'
import Card from './Card'
import { Link } from 'react-router-dom'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

export default function Course() {
  const [book, setBook] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get(`${API_URL}/book`)

        console.log('Books API response:', res.data)

        // Make sure the response is an array
        const books = Array.isArray(res.data)
          ? res.data
          : res.data.books || []

        setBook(books)
      } catch (error) {
        console.error('Error fetching books:', error)
        setError('Unable to load books. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    getBook()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">

        {/* Hero Section */}
        <div className="pt-32 pb-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-10 h-[2px] bg-pink-600"></span>
            <span className="text-pink-600 text-xs font-semibold uppercase tracking-[3px]">
              Explore Our Collection
            </span>
            <span className="w-10 h-[2px] bg-pink-600"></span>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white leading-tight">
            We're Delighted to Have You
            <span className="text-pink-600 block mt-2">Here!</span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-gray-500 dark:text-gray-400 text-sm md:text-base leading-7">
            Discover a world of knowledge with our carefully selected
            collection of books. Explore new subjects, develop your skills,
            and find your next favorite read.
          </p>

          <Link to="/">
            <button className="mt-8 px-7 py-3 rounded-lg bg-pink-600 text-white font-semibold shadow-md shadow-pink-500/20 hover:bg-pink-700 hover:shadow-lg hover:-translate-y-1 active:scale-95 transition-all duration-300">
              ← Back to Home
            </button>
          </Link>
        </div>

        {/* Collection Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-8">
          <div>
            <span className="text-pink-600 text-xs font-semibold uppercase tracking-[2px]">
              Our Library
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 dark:text-white mt-1">
              All Books
            </h2>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="w-9 h-9 rounded-full bg-pink-100 dark:bg-slate-800 flex items-center justify-center text-pink-600 font-bold">
              {book.length}
            </span>
            Books Available
          </div>
        </div>

        {/* Book Cards */}
        {loading ? (
          <p className="text-center py-10 text-gray-500 dark:text-gray-300">
            Loading books...
          </p>
        ) : error ? (
          <p className="text-center py-10 text-red-500">{error}</p>
        ) : book.length === 0 ? (
          <p className="text-center py-10 text-gray-500 dark:text-gray-300">
            No books available.
          </p>
        ) : (
          <div className="pb-16 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {book.map((item) => (
              <Card
                key={item._id || item.id}
                item={item}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}
