
import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {

    return (

        <div className="min-h-screen bg-white">

            {/* Navbar */}

            <nav className="flex items-center justify-between px-8 md:px-16 py-5 shadow-sm">

                <h1 className="text-2xl font-bold text-indigo-600">
                    TaskFlow.
                </h1>

                <div className="flex items-center gap-6">

                    <Link to="/" className="text-gray-600 hover:text-indigo-600">
                        Home
                    </Link>

                    <Link to="/login" className="text-gray-600 hover:text-indigo-600">
                        Login
                    </Link>

                    <Link
                        to="/register"
                        className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Get Started
                    </Link>

                </div>

            </nav>


            {/* Hero Section */}

            <section className="min-h-[75vh] flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-indigo-50 via-white to-purple-50">

                <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                    Organize your life better
                </span>

                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 max-w-4xl leading-tight">

                    Manage Your Tasks.
                    <span className="text-indigo-600">
                        {' '}Achieve More.
                    </span>

                </h1>

                <p className="text-gray-500 text-lg mt-6 max-w-2xl">

                    Stay organized, track your progress and
                    accomplish your goals with TaskFlow.
                    Your personal task management platform.

                </p>

                <div className="flex gap-4 mt-8">

                    <Link
                        to="/register"
                        className="bg-indigo-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                    >
                        Start For Free →
                    </Link>

                    <Link
                        to="/login"
                        className="border border-gray-300 px-7 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                    >
                        Login
                    </Link>

                </div>

            </section>


            {/* Features */}

            <section className="py-20 px-8 md:px-16">

                <h2 className="text-3xl font-bold text-center text-gray-900">
                    Everything You Need
                </h2>

                <p className="text-center text-gray-500 mt-3">
                    Simple tools to keep your productivity on track.
                </p>

                <div className="grid md:grid-cols-3 gap-8 mt-12">

                    <div className="p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition">
                        <div className="text-4xl mb-5">📝</div>
                        <h3 className="text-xl font-bold mb-3">
                            Create Tasks
                        </h3>
                        <p className="text-gray-500">
                            Add and organize all your daily activities in one place.
                        </p>
                    </div>

                    <div className="p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition">
                        <div className="text-4xl mb-5">📊</div>
                        <h3 className="text-xl font-bold mb-3">
                            Track Progress
                        </h3>
                        <p className="text-gray-500">
                            Monitor your pending and completed tasks.
                        </p>
                    </div>

                    <div className="p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition">
                        <div className="text-4xl mb-5">⚡</div>
                        <h3 className="text-xl font-bold mb-3">
                            Stay Productive
                        </h3>
                        <p className="text-gray-500">
                            Focus on what matters and achieve your goals.
                        </p>
                    </div>

                </div>

            </section>


            {/* Footer */}

            <footer className="bg-gray-900 text-white text-center py-8">

                <h2 className="text-xl font-bold text-indigo-400">
                    TaskFlow.
                </h2>

                <p className="text-gray-400 mt-2">
                    Make every day productive.
                </p>

                <p className="text-gray-500 text-sm mt-5">
                    © 2026 TaskFlow. All rights reserved.
                </p>

            </footer>

        </div>

    )
}

export default Home
