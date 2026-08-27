import { useState } from "react";
import {useNavigate} from 'react-router-dom'

import axios from 'axios'

function CustomerLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    // const [name, setName] = useState("");

    const navigate = useNavigate()


   const handleLogin = async(e) => {
        e.preventDefault()

        try{
            const res = await axios.post(`http://localhost:3000/user/login`, {email, password})
            console.log(res)
            localStorage.setItem("userId", res.data.userId);
            navigate('/customer/home')
        }
        catch(err) {
            console.log(err)
            // setError(err.message)
        }
        finally{
            // setLoading(false)
        }
    }



    return (
        <div className="auth-page">
            <div className="auth-card">
            <span className="eyebrow">Customer portal</span>
            <h2>Welcome back</h2>
            <p className="subtitle">Sign in to browse the menu and place your order.</p>

            <form className="auth-form" onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Login</button>
            </form>

            <a className="form-link" href="/customer/signup">Create an account</a>
            </div>
        </div>
    );
}

export default CustomerLogin;
