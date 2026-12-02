
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Course from "./Components/Course";
import Home from "./Home/Home";
import Courses from "./Courses/Courses";
import Signup from "./Components/Signup";
import Login from "./Components/Login";
import BookDetails from "./Components/BookDetails";
import About from "./Components/About";
import Contact from "./Components/Contact";

import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/AuthProvider";

export default function App() {

  const [authUser, setAuthUser] = useAuth();

  console.log(authUser);

  return (
    <>
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "10px",
            background: "#333",
            color: "#fff",
          },
        }}
      />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/course"
          element={authUser ? <Courses /> : <Navigate to="/signup" />}
        />

        <Route path="/signup" element={<Signup />} />

        <Route path="/login" element={<Login />} />

        {/* Book Details Route */}
        <Route
          path="/book-details"
          element={<BookDetails />}
        />
          <Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />

      </Routes>
    
    </>
  );
}
