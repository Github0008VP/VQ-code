import { useState } from "react";
import {useNavigate} from 'react-router-dom'
import axios from "axios";

function CustomerSignup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate()

    const handleSignup = async (e) => {
        e.preventDefault();


        try {
            const res = await axios.post(
                "http://localhost:3000/user/signup",
                { name, email, password }
            );

            console.log(res);    
            alert("Signup successful");
            navigate('/customer/home')

        }
        catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
            <span className="eyebrow">Customer portal</span>
            <h2>Create your account</h2>
            <p className="subtitle">Join us and order food in a few simple steps.</p>

            <form className="auth-form" onSubmit={handleSignup}>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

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

                <button type="submit">Signup</button>

            </form>

            <a className="form-link" href="/customer/login">Already have an account? Sign in</a>
            </div>
        </div>
    );
}

export default CustomerSignup;
