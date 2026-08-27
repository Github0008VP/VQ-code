import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function RestaurantSignup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:3000/restaurant/signup",
                { name, email, password }
            );

            console.log(res);

            alert("Signup successful. Wait for admin approval.");

            navigate("/restaurant");
        }
        catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
            <span className="eyebrow">Restaurant portal</span>
            <h2>Create restaurant account</h2>
            <p className="subtitle">Register your restaurant and build your menu.</p>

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

            <button className="secondary-button" onClick={() => navigate("/restaurant/login")}>
                Already have an account?
            </button>
            </div>
        </div>
    );
}

export default RestaurantSignup;
