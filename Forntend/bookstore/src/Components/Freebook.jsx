
import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./Card";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Freebook() {

  const [book, setBook] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const getBook = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL;
        const res= await axios.get(`${API_URL}/book`);
        setBook(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getBook();

  }, []);

  const filterdata = book.filter(
    (data) => data.category === "Free"
  );

  return (

    <section className="relative py-16 md:py-24
      bg-gray-50 dark:bg-slate-950 overflow-hidden">

      {/* Background Decoration */}
      <div className="absolute -top-20 -right-20
        w-80 h-80 bg-pink-400/10
        rounded-full blur-3xl pointer-events-none" />

      <div className="absolute bottom-0 -left-20
        w-80 h-80 bg-purple-400/10
        rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-screen-2xl mx-auto
        px-4 sm:px-6 md:px-12">

        {/* Heading Section */}
        <div className="flex flex-col md:flex-row
          md:items-end md:justify-between
          gap-6 mb-12">

          <div className="max-w-2xl">

            <span className="inline-flex items-center gap-2
              px-4 py-2 rounded-full
              bg-pink-100 dark:bg-pink-500/10
              text-pink-600 dark:text-pink-400
              text-xs font-bold uppercase tracking-widest mb-5">

              <span className="w-2 h-2 bg-pink-600 rounded-full" />
              Special Collection

            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl
              font-serif font-extrabold
              text-gray-900 dark:text-white leading-tight">

              Free Offer
              <span className="text-pink-600"> Books.</span>

            </h1>

            <p className="mt-4 text-gray-500
              dark:text-gray-400 text-sm sm:text-base
              leading-7 max-w-xl">

              Explore our exclusive collection of free books.
              Discover new ideas, learn programming and
              improve your knowledge without spending money.

            </p>

          </div>

          {/* Book Counter */}
          <div className="flex items-center gap-4
            bg-white dark:bg-slate-900
            border border-gray-200 dark:border-slate-700
            shadow-md rounded-2xl p-4 min-w-fit">

            <div className="w-14 h-14 rounded-xl
              bg-pink-100 dark:bg-pink-500/10
              flex items-center justify-center text-3xl">
              📚
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider
                text-gray-400 font-semibold">
                Available Books
              </p>

              <h2 className="text-2xl font-bold
                text-gray-900 dark:text-white">
                {filterdata.length}
              </h2>
            </div>

          </div>

        </div>


        {/* Divider */}
        <div className="w-full h-px
          bg-gradient-to-r from-pink-500/50
          via-gray-200 dark:via-slate-700
          to-transparent mb-10" />


        {/* Loading */}
        {loading ? (

          <div className="flex justify-center py-24">
            <div className="w-12 h-12 rounded-full
              border-4 border-pink-200
              border-t-pink-600 animate-spin" />
          </div>

        ) : filterdata.length > 0 ? (

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 }
            }}
            className="!pb-14"
          >

            {filterdata.map((item) => (

              <SwiperSlide
                key={item._id || item.id}
                className="h-auto"
              >
                <Card item={item} />
              </SwiperSlide>

            ))}

          </Swiper>

        ) : (

          /* Empty State */
          <div className="text-center py-20
            bg-white dark:bg-slate-900
            border border-gray-200 dark:border-slate-700
            rounded-2xl shadow-sm">

            <div className="text-6xl mb-5">📖</div>

            <h2 className="text-2xl font-bold
              text-gray-900 dark:text-white mb-3">
              No Free Books Available
            </h2>

            <p className="text-gray-500 dark:text-gray-400">
              New books are coming soon. Stay connected!
            </p>

          </div>

        )}

      </div>

    </section>
  );
}
