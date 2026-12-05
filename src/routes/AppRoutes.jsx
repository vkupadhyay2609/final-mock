
import React, { useContext } from 'react'

import {
    createBrowserRouter,
    Navigate,
    Outlet,
    RouterProvider
} from 'react-router-dom'

import { contextAPI } from '../context/AuthContext'

import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Profile from '../pages/Profile'


// Public Route

const PublicRoute = () => {

    let { user } = useContext(contextAPI)

    return user ? <Navigate to="/profile" /> : <Outlet />

}


// Private Route

const PrivateRoute = () => {

    let { user } = useContext(contextAPI)

    return user ? <Outlet /> : <Navigate to="/login" />

}


const router = createBrowserRouter([

    {
        element: <PublicRoute />,
        children: [

            {
                path: '/',
                element: <Home />
            },

            {
                path: '/login',
                element: <Login />
            },

            {
                path: '/register',
                element: <Register />
            }

        ]
    },

    {
        element: <PrivateRoute />,
        children: [

            {
                path: '/profile',
                element: <Profile />
            }

        ]
    }

])


const AppRoutes = () => {

    return <RouterProvider router={router} />

}

export default AppRoutes
