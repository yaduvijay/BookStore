
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthProvider'

const API_URL = import.meta.env.VITE_API_URL

export default function Login() {

    const navigate = useNavigate()
    const [authUser, setAuthUser] = useAuth()

    const handleLogin = async (e) => {
        e.preventDefault()

        const form = e.target

        const email = form.email.value.trim()
        const password = form.password.value

        if (!email || !password) {
            toast.error('Please fill all required fields!')
            return
        }

        try {
            const res = await axios.post(
                `${API_URL}/user/login`,
                { email, password },
                { withCredentials: true }
            )

            if (!res.data.user) {
                toast.error('User data not received from server!')
                return
            }

            localStorage.setItem(
                'User',
                JSON.stringify(res.data.user)
            )

            setAuthUser(res.data.user)

            toast.success(res.data.message || 'Login successful!')

            document.getElementById('my_modal_3')?.close()

            form.reset()
            navigate('/')

        } catch (error) {
            console.error('Login Error:', error)

            toast.error(
                error.response?.data?.message ||
                'Login failed. Please try again.'
            )
        }
    }

    return (
        <dialog id="my_modal_3" className="modal">
            <div className="modal-box max-w-md rounded-2xl shadow-2xl bg-white dark:bg-slate-800">

                <form method="dialog">
                    <button
                        type="submit"
                        className="absolute right-4 top-4 w-9 h-9"
                    >
                        ✕
                    </button>
                </form>

                <h3 className="font-bold text-2xl text-center text-gray-800 dark:text-white">
                    Welcome Back!
                </h3>

                <p className="text-center text-gray-500 dark:text-gray-400 mt-2">
                    Login to continue your learning journey.
                </p>

                <form onSubmit={handleLogin} className="mt-6 space-y-4">

                    <div>
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 border rounded-lg"
                        />
                    </div>

                    <div>
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            required
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 border rounded-lg"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-pink-500 text-white font-semibold py-3 rounded-lg hover:bg-pink-600"
                    >
                        Login
                    </button>

                    <p className="text-center text-sm">
                        Not registered?
                        <Link
                            to="/signup"
                            onClick={() => document.getElementById('my_modal_3')?.close()}
                            className="ml-1 text-pink-500 font-semibold"
                        >
                            Sign up
                        </Link>
                    </p>

                </form>
            </div>
        </dialog>
    )
}
