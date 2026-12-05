import React from 'react'
import AuthContext from './context/AuthContext'
import AppRoutes from './routes/AppRoutes'

const App = () => {

    return (
        <AuthContext>
            <AppRoutes />
        </AuthContext>
    )

}

export default App