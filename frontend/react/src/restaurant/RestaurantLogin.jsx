import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function RestaurantLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:3000/restaurant/login",
                { email, password }
            );

            console.log(res);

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
            <h2>Welcome back</h2>
            <p className="subtitle">Sign in to manage your food menu.</p>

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

            <button className="secondary-button" onClick={() => navigate("/restaurant/signup")}>
                Create Restaurant Account
            </button>
            </div>
        </div>
    );
}

export default RestaurantLogin;
