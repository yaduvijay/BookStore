
import React from 'react'
import Login from './Login'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const API_URL = import.meta.env.VITE_API_URL

export default function Signup() {

    const navigate = useNavigate()

    const handleSignup = async (e) => {
        e.preventDefault()

        const form = e.target

        const name = form.name.value.trim()
        const email = form.email.value.trim()
        const password = form.password.value
        const confirmPassword = form.confirmPassword.value

        if (!name || !email || !password || !confirmPassword) {
            toast.error("Please fill all required fields!")
            return
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match!")
            return
        }

        try {
            const userInfo = {
                Fullname: name,
                email,
                password
            }

            const res = await axios.post(
                `${API_URL}/user/signup`,
                userInfo,
                { withCredentials: true }
            )

            toast.success(
                res.data.message || "Account created successfully!"
            )

            if (res.data.user) {
                localStorage.setItem(
                    "User",
                    JSON.stringify(res.data.user)
                )
            }

            form.reset()
            navigate('/')

        } catch (error) {
            console.error("Signup Error:", error)

            toast.error(
                error.response?.data?.message ||
                "Signup failed. Please try again."
            )
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gray-50 dark:bg-slate-900">

            <div className="relative w-full max-w-md p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl">

                <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="absolute right-4 top-4"
                >
                    ✕
                </button>

                <div className="flex justify-center mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                        B
                    </div>
                </div>

                <h3 className="font-bold text-3xl text-center text-gray-800 dark:text-white">
                    Create Account
                </h3>

                <p className="text-center text-gray-500 mt-2 text-sm">
                    Join us and start your learning journey!
                </p>

                <form onSubmit={handleSignup} className="mt-7 space-y-5">

                    <div>
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="Enter your full name"
                            className="w-full px-4 py-3 rounded-xl border"
                        />
                    </div>

                    <div>
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 rounded-xl border"
                        />
                    </div>

                    <div>
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            required
                            minLength={6}
                            placeholder="Create a password"
                            className="w-full px-4 py-3 rounded-xl border"
                        />
                    </div>

                    <div>
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            required
                            minLength={6}
                            placeholder="Confirm your password"
                            className="w-full px-4 py-3 rounded-xl border"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold"
                    >
                        Create Account
                    </button>

                </form>

                <div className="mt-6 flex items-center justify-center gap-2">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                        Already have an account?
                    </p>

                    <button
                        type="button"
                        onClick={() => {
                            document.getElementById("my_modal_3")?.showModal()
                        }}
                        className="text-sm font-bold text-pink-500"
                    >
                        Login
                    </button>
                </div>

                <Login />

            </div>
        </div>
    )
}
