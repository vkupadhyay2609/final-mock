import React, { useState } from 'react'

const Register = () => {
    let [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })
    const handleChange = (e) => {
        setData((p) => ({ ...p, [e.target.name]: e.target.value }))
    }


    return (
        <div>
            <form onSubmit={(e) => {
                e.preventDefault()
                console.log(data);

            }}>
                <input type="text" name='name'
                    placeholder='enter name' value={data.name} onChange={handleChange}
                /> <br />
                <input type="email" name='email'
                    placeholder='enter email' value={data.email} onChange={handleChange} />
                <br />
                <input type="password" placeholder='enter password' name='password' value={data.password} onChange={handleChange} />
                <br />
                <input type="password" placeholder='re-enter Password' name='confirmPassword' value={data.confirmPassword} onChange={handleChange} />
                <br />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default Register