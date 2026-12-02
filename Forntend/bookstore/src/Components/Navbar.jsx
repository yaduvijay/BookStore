
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Login from './Login'



import Logout from './Logout'
import { useAuth } from '../context/AuthProvider'

export default function Navbar() {
  const [authUser, setAuthUser] = useAuth()


 const [theme, setTheme] = useState(
  () => localStorage.getItem("theme") || "light"
);

useEffect(() => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  localStorage.setItem("theme", theme);
}, [theme]);

  const navItem = (
    <>
      <li><Link to="/" className="nav-link">Home</Link></li>
      <li><Link to="/course" className="nav-link">Courses</Link></li>
      <li><Link to="/contact" className="nav-link">Contact</Link></li>
      <li><Link to="/about" className="nav-link">About</Link></li>
    </>
  )

  return (
    <>
      
<header className="fixed top-0 left-0 w-full z-50 px-3 sm:px-5 lg:px-10 pt-4">

  <nav className="max-w-screen-2xl mx-auto
    flex items-center justify-between
    gap-4 px-4 sm:px-6 lg:px-8 py-3.5
    rounded-2xl
    bg-white/95 dark:bg-slate-900/95
    backdrop-blur-xl
    border border-gray-200/80 dark:border-slate-700
    shadow-lg shadow-gray-900/5 dark:shadow-black/20">

    {/* LOGO */}
    <Link to="/" className="flex items-center gap-3 shrink-0 group">

      <div className="w-12 h-12 rounded-xl
        bg-gradient-to-br from-pink-500 to-pink-700
        flex items-center justify-center
        text-white text-2xl font-serif font-bold
        shadow-md shadow-pink-500/20
        group-hover:scale-105 transition duration-300">
        B
      </div>

      <div>
        <h1 className="text-xl md:text-2xl font-serif font-extrabold
          tracking-tight text-gray-900 dark:text-white">
          BookStore<span className="text-pink-600">.</span>
        </h1>

        <p className="text-[9px] sm:text-[10px]
          tracking-[3px] uppercase font-semibold
          text-gray-500 dark:text-gray-400">
          Read. Learn. Grow.
        </p>
      </div>

    </Link>


    {/* DESKTOP NAVIGATION */}
    <div className="hidden lg:flex items-center">
      <ul className="flex items-center gap-1
        text-sm font-semibold text-gray-600 dark:text-gray-300">

        {navItem}

      </ul>
    </div>


    {/* RIGHT SIDE */}
    <div className="flex items-center gap-2 sm:gap-3">

      {/* SEARCH */}
      <div className="hidden md:flex items-center gap-2
        px-3 py-2.5 rounded-xl
        bg-gray-100 dark:bg-slate-800
        border border-transparent
        hover:border-pink-300
        focus-within:border-pink-500
        focus-within:bg-white dark:focus-within:bg-slate-800
        transition-all duration-300">

        <svg className="w-5 h-5 text-gray-400"
          fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" strokeWidth="2" />
          <path d="m21 21-4-4" strokeWidth="2" />
        </svg>

        <input
          type="search"
          placeholder="Search books..."
          className="w-24 lg:w-32 xl:w-40
            bg-transparent outline-none
            text-sm text-gray-800 dark:text-white
            placeholder:text-gray-400"
        />

      </div>


      {/* THEME BUTTON */}
      <button
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        className="w-10 h-10 rounded-xl
          flex items-center justify-center
          bg-gray-100 dark:bg-slate-800
          text-gray-700 dark:text-yellow-400
          hover:bg-pink-100 dark:hover:bg-slate-700
          hover:scale-105 transition-all duration-300"
        aria-label="Toggle theme"
      >
        <span className="text-xl">
          {theme === 'light' ? '☾' : '☀'}
        </span>
      </button>


      {/* AUTH BUTTON */}
      {authUser ? (
        <div className="hidden sm:block">
          <Logout />
        </div>
      ) : (
        <button
          type="button"
          onClick={() =>
            document.getElementById('my_modal_3')?.showModal()
          }
          className="hidden sm:block
            px-5 lg:px-6 py-2.5 rounded-xl
            bg-gradient-to-r from-pink-600 to-pink-500
            text-white text-sm font-bold
            shadow-md shadow-pink-500/20
            hover:from-pink-700 hover:to-pink-600
            hover:shadow-lg hover:-translate-y-0.5
            active:scale-95 transition-all duration-300"
        >
          Login
        </button>
      )}


      {/* MOBILE MENU */}
      <div className="dropdown dropdown-end lg:hidden">

        <button
          tabIndex={0}
          aria-label="Open navigation menu"
          className="w-10 h-10 rounded-xl
            bg-gray-100 dark:bg-slate-800
            flex items-center justify-center
            text-gray-800 dark:text-white
            hover:bg-pink-100 dark:hover:bg-slate-700
            transition duration-300">

          <svg className="w-6 h-6"
            fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="2" strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16" />
          </svg>

        </button>

        <ul tabIndex={-1}
          className="dropdown-content menu mt-4 p-3 w-60
            rounded-2xl shadow-2xl
            bg-white dark:bg-slate-900
            text-gray-800 dark:text-white
            border border-gray-200 dark:border-slate-700
            space-y-1">

          {navItem}

          {!authUser && (
            <li className="sm:hidden">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('my_modal_3')?.showModal()
                }
                className="text-pink-600 font-bold">
                Login
              </button>
            </li>
          )}

          {authUser && (
            <li className="sm:hidden">
              <Logout />
            </li>
          )}

        </ul>

      </div>

      {/* LOGIN MODAL COMPONENT */}
      <Login />

    </div>

  </nav>
</header>


      {/* Custom Navigation Styling */}
      <style>{`
        .nav-link {
          padding: 10px 16px;
          border-radius: 8px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          color: #db2777;
          background: rgba(236, 72, 153, 0.08);
        }
      `}</style>

    </>
  )
}
