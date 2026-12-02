
import React from 'react'
import { useAuth } from '../context/AuthProvider'
import toast from 'react-hot-toast'

export default function Logout() {

    const [, setAuthUser] = useAuth()

    const handleLogout = () => {
        try {
            localStorage.removeItem('User')

            setAuthUser(null)

            toast.success('Logout successfully!')

        } catch (error) {
            console.error('Logout Error:', error)
            toast.error('Something went wrong!')
        }
    }

    return (
        <button
            type="button"
            onClick={handleLogout}
            className="px-3 py-2 bg-red-500 text-white rounded-md cursor-pointer hover:bg-red-600 transition-all"
        >
            Logout
        </button>
    )
}
