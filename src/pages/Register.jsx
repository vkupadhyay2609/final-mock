
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { contextAPI } from '../context/AuthContext'

const Register = () => {

    let { register } = useContext(contextAPI)
    let navigate = useNavigate()

    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        task: []
    })

    const [message, setMessage] = useState('')

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        let result = await register(form)

        if (result.success) {
            alert(result.message)
            navigate('/login')
        } else {
            setMessage(result.message)
        }
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-purple-100 px-4 py-10">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-indigo-600">
                        Create Account
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Start managing your tasks today
                    </p>

                </div>

                {message && (
                    <p className="text-red-500 text-sm mb-4">
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Create a password"
                            required
                            minLength={6}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition duration-300"
                    >
                        Create Account
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Already have an account?

                    <Link to="/login" className="text-indigo-600 font-semibold ml-1">
                        Login
                    </Link>
                </p>

            </div>

        </div>

    )
}

export default Register
