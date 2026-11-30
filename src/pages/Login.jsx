import React, { useState } from 'react'

const Login = () => {
    let [data, setData] = useState({
        name: "",
        email: ""
    })
    const handleChange = (e) => {
        setData((p) => ({ ...p, [e.target.name]: e.target.value }))
    }


    return (
        <div>
            <form onSubmit={(e) => {
                e.preventDefault()

            }}>
                <input type="text" name='name'
                    placeholder='enter name' value={data.name} onChange={handleChange}
                /> <br />
                <input type="email" name='email'
                    placeholder='enter email' value={data.email} onChange={handleChange} />
                <br />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default Login