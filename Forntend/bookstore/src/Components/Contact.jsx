
import React, { useState } from "react";
import toast from "react-hot-toast";
import Navbar from "./Navbar";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email ||
        !formData.subject || !formData.message) {
      toast.error("Please fill all fields");
      return;
    }

    console.log("Contact Form Data:", formData);

    toast.success("Message submitted successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 pt-28 md:pt-32 pb-16 px-5">

     
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-pink-600 mb-4">
          Contact Us
        </h1>

        <p className="text-gray-500 dark:text-gray-400">
          Have any questions? We'd love to hear from you.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

        
        <div className="bg-pink-600 text-white p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-bold mb-6">
            Get In Touch
          </h2>

          <p className="mb-8 leading-7">
            Contact us for any questions, suggestions or support
            regarding our bookstore.
          </p>

          <div className="space-y-7">

            <div>
              <h3 className="font-bold text-lg">📧 Email</h3>
              <p>vijaya@yourbookstore.com</p>
            </div>

            <div>
              <h3 className="font-bold text-lg">📞 Phone</h3>
              <p>+91 XXXXXXXX</p>
            </div>

            <div>
              <h3 className="font-bold text-lg">📍 Address</h3>
              <p>Greater Noida, India</p>
            </div>

            <div>
              <h3 className="font-bold text-lg">⏰ Working Hours</h3>
              <p>Monday - Saturday: 9 AM - 6 PM</p>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-bold mb-6 dark:text-white">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg dark:bg-slate-800 dark:text-white"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg dark:bg-slate-800 dark:text-white"
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg dark:bg-slate-800 dark:text-white"
              required
            />

            <textarea
              name="message"
              placeholder="Write your message..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg dark:bg-slate-800 dark:text-white"
              required
            />

            <button
              type="submit"
              className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded-lg transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </div>
    </>
  );
}
