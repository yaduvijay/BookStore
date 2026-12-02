
import React, { useEffect, useState } from 'react'

import Card from './Card'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function Course() {
    const [book,setBook]=useState([])
    useEffect(()=>{
        const getBook=async()=>{
            try{
                    const API_URL = import.meta.env.VITE_API_URL;
                    const res= await axios.get(`${API_URL}/book`);
                    console.log(res.data)
                    setBook(res.data)
            }catch(error){
                console.log(error)

            }
        }
        getBook();

    },[])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900
      transition-colors duration-300">

      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">

        {/* Hero Section */}
        <div className="pt-32 pb-16 text-center">

          {/* Small Heading */}
          <div className="flex items-center justify-center gap-2 mb-4">

            <span className="w-10 h-[2px] bg-pink-600"></span>

            <span className="text-pink-600 text-xs font-semibold
              uppercase tracking-[3px]">
              Explore Our Collection
            </span>

            <span className="w-10 h-[2px] bg-pink-600"></span>

          </div>

          {/* Main Heading */}
          <h1 className="text-3xl md:text-5xl font-serif font-bold
            text-gray-900 dark:text-white leading-tight">

            We're Delighted to Have You

            <span className="text-pink-600 block mt-2">
              Here!
            </span>

          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl mx-auto
            text-gray-500 dark:text-gray-400
            text-sm md:text-base leading-7">

            Discover a world of knowledge with our carefully selected
            collection of books. Explore new subjects, develop your skills,
            and find your next favorite read.

          </p>

          {/* Back Button */}
          <Link to="/">
            <button
              className="mt-8 px-7 py-3 rounded-lg
                bg-pink-600 text-white font-semibold
                shadow-md shadow-pink-500/20
                hover:bg-pink-700 hover:shadow-lg
                hover:-translate-y-1
                active:scale-95
                transition-all duration-300">

              ← Back to Home

            </button>
          </Link>

        </div>

        {/* Collection Header */}
        <div className="flex flex-col sm:flex-row
          justify-between sm:items-center gap-3 mb-8">

          <div>

            <span className="text-pink-600 text-xs
              font-semibold uppercase tracking-[2px]">
              Our Library
            </span>

            <h2 className="text-2xl md:text-3xl font-serif
              font-bold text-gray-900 dark:text-white mt-1">
              All Books
            </h2>

          </div>

          {/* Book Count */}
          <div className="flex items-center gap-2
            text-sm text-gray-500 dark:text-gray-400">

            <span className="w-9 h-9 rounded-full
              bg-pink-100 dark:bg-slate-800
              flex items-center justify-center
              text-pink-600 font-bold">
              {book.length}
            </span>

            Books Available

          </div>

        </div>

        {/* Book Cards */}
        <div className="pb-16 grid grid-cols-1 gap-7
          sm:grid-cols-2 lg:grid-cols-3">

          {book.map((item) => (

            <Card
              key={item.id}
              item={item}
            />

          ))}

        </div>

      </div>

    </div>
  )
}
