
import React, { useContext, useState } from 'react'
import { contextAPI } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Profile = () => {

    let {
        user,
        tasks,
        addTask,
        deleteTask,
        updateTask,
        logout
    } = useContext(contextAPI)

    let navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [editId, setEditId] = useState(null)

    const [editValue, setEditValue] = useState('')

    // Add Task

    const handleAdd = (e) => {

        e.preventDefault()

        if (!title.trim()) return

        addTask(title)

        setTitle('')

    }


    // Delete Task

    const handleDelete = (id) => {

        deleteTask(id)

    }


    // Start Editing

    const handleEdit = (task) => {

        setEditId(task.id)

        setEditValue(task.task)

    }


    // Save Edited Task

    const handleUpdate = (id) => {

        if (!editValue.trim()) return

        updateTask(id, {
            task: editValue
        })

        setEditId(null)

        setEditValue('')

    }


    // Change Status

    const handleStatus = (task) => {

        updateTask(task.id, {
            status: task.status === 'pending'
                ? 'completed'
                : 'pending'
        })

    }


    // Logout

    const handleLogout = () => {

        logout()

        navigate('/login')

    }


    let completed = tasks.filter(
        task => task.status === 'completed'
    ).length

    let pending = tasks.filter(
        task => task.status === 'pending'
    ).length


    return (

        <div className="min-h-screen bg-gray-50">

            {/* Navbar */}

            <nav className="bg-white shadow-sm px-6 md:px-12 py-5 flex justify-between items-center">

                <h1 className="text-2xl font-bold text-indigo-600">
                    TaskFlow.
                </h1>

                <div className="flex items-center gap-4">

                    <span className="hidden sm:block text-gray-600">
                        {user?.name}
                    </span>

                    <button
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
                    >
                        Logout
                    </button>

                </div>

            </nav>


            {/* Dashboard */}

            <main className="max-w-6xl mx-auto px-5 py-10">

                <div className="mb-10">

                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome, {user?.name} 👋
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Here's what's happening with your tasks today.
                    </p>

                </div>


                {/* Statistics */}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">

                    <div className="bg-white p-6 rounded-xl shadow-sm border">
                        <p className="text-gray-500">
                            Total Tasks
                        </p>

                        <h2 className="text-3xl font-bold mt-3 text-indigo-600">
                            {tasks.length}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border">
                        <p className="text-gray-500">
                            Pending Tasks
                        </p>

                        <h2 className="text-3xl font-bold mt-3 text-orange-500">
                            {pending}
                        </h2>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border">
                        <p className="text-gray-500">
                            Completed Tasks
                        </p>

                        <h2 className="text-3xl font-bold mt-3 text-green-600">
                            {completed}
                        </h2>
                    </div>

                </div>


                {/* Add Task */}

                <div className="bg-white p-6 rounded-xl shadow-sm border mb-8">

                    <h2 className="text-xl font-bold mb-5">
                        Add New Task
                    </h2>

                    <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-4">

                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="What do you need to do?"
                            className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <button
                            type="submit"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold transition"
                        >
                            + Add Task
                        </button>

                    </form>

                </div>


                {/* Task List */}

                <div className="bg-white rounded-xl shadow-sm border p-6">

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-xl font-bold">
                            My Tasks
                        </h2>

                        <span className="text-sm text-gray-500">
                            {tasks.length} tasks
                        </span>

                    </div>


                    {tasks.length === 0 ? (

                        <div className="text-center py-16">

                            <div className="text-5xl mb-4">
                                📋
                            </div>

                            <h3 className="text-lg font-semibold text-gray-700">
                                No tasks yet
                            </h3>

                            <p className="text-gray-400 mt-2">
                                Add your first task to get started!
                            </p>

                        </div>

                    ) : (

                        <div className="space-y-4">

                            {tasks.map(task => (

                                <div
                                    key={task.id}
                                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-gray-100 rounded-xl p-4 hover:bg-gray-50 transition"
                                >

                                    <div className="flex items-center gap-4 flex-1">

                                        <input
                                            type="checkbox"
                                            checked={task.status === 'completed'}
                                            onChange={() => handleStatus(task)}
                                            className="w-5 h-5 accent-indigo-600 cursor-pointer"
                                        />

                                        {editId === task.id ? (

                                            <input
                                                value={editValue}
                                                onChange={(e) => setEditValue(e.target.value)}
                                                className="flex-1 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                                            />

                                        ) : (

                                            <span className={`font-medium ${
                                                task.status === 'completed'
                                                ? 'line-through text-gray-400'
                                                : 'text-gray-800'
                                            }`}>
                                                {task.task}
                                            </span>

                                        )}

                                    </div>


                                    <div className="flex items-center gap-3">

                                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                            task.status === 'completed'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-orange-100 text-orange-700'
                                        }`}>
                                            {task.status}
                                        </span>


                                        {editId === task.id ? (

                                            <button
                                                onClick={() => handleUpdate(task.id)}
                                                className="text-green-600 font-semibold hover:text-green-800"
                                            >
                                                Save
                                            </button>

                                        ) : (

                                            <button
                                                onClick={() => handleEdit(task)}
                                                className="text-indigo-600 font-semibold hover:text-indigo-800"
                                            >
                                                Edit
                                            </button>

                                        )}


                                        <button
                                            onClick={() => handleDelete(task.id)}
                                            className="text-red-500 font-semibold hover:text-red-700"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </main>

        </div>

    )

}

export default Profile
