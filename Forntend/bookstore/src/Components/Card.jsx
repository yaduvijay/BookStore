
import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Card({ item }) {

  const navigate = useNavigate();

  const handleBuy = () => {
    navigate('/book-details', {
      state: { item: item }
    });
  };

  return (
    <div className="group bg-white dark:bg-slate-900
      border border-gray-200 dark:border-slate-700
      rounded-xl overflow-hidden
      shadow-md hover:shadow-xl
      hover:shadow-pink-500/10
      hover:-translate-y-2
      transition-all duration-300
      cursor-pointer">

      {/* Image */}
      <div className="relative overflow-hidden">

        <img
          src={item.image}
          alt={item.name}
          className="w-full h-56 object-cover
          group-hover:scale-105
          transition-transform duration-500"
        />

        {/* Free Badge */}
        <span className="absolute top-3 left-3
          bg-pink-600 text-white
          px-4 py-1 rounded-full
          text-xs font-semibold tracking-wide shadow-md">
          FREE
        </span>

      </div>

      {/* Card Content */}
      <div className="p-5">

        <h2 className="text-xl font-serif font-bold
          text-gray-900 dark:text-white
          mb-2 group-hover:text-pink-600
          transition-colors duration-300">
          {item.name}
        </h2>

        <p className="text-sm leading-6
          text-gray-500 dark:text-gray-400 mb-5">
          {item.title}
        </p>

        {/* Bottom Section */}
        <div className="flex justify-between items-center
          pt-4 border-t border-gray-100 dark:border-slate-700">

          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider">
              Price
            </p>

            <span className="text-lg font-bold text-pink-600">
              Free
            </span>
          </div>

          {/* Buy Button */}
          <button
            type="button"
            onClick={handleBuy}
            className="px-5 py-2.5 rounded-lg
            bg-pink-600 text-white
            font-semibold text-sm
            hover:bg-pink-700
            hover:shadow-lg hover:shadow-pink-500/20
            active:scale-95
            transition-all duration-300">

            Buy Now

          </button>

        </div>

      </div>

    </div>
  )
}
