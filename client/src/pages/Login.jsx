
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            setMessage("Login successful!");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Login failed"
            );
        }
    };

    return (
        <div className="auth-page">

            <header className="auth-header">
                <h1>Smart Study Planner</h1>
                <p>Welcome back! Continue your learning journey.</p>
            </header>

            <main className="auth-container">

                <section className="auth-card">

                    <div className="auth-heading">
                        <h2>Welcome Back!</h2>
                        <p>Login to access your study dashboard</p>
                    </div>

                    <form onSubmit={handleLogin}>

                        <div className="auth-field">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Password</label>

                            <div className="password-wrapper">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="auth-button">
                            Login to Account
                        </button>

                    </form>

                    <div className="auth-footer">
                        <p>Don't have an account?</p>

                        <button
                            type="button"
                            className="auth-link"
                            onClick={() => navigate("/")}
                        >
                            Create New Account
                        </button>
                    </div>

                    {message && (
                        <p className="auth-message">{message}</p>
                    )}

                </section>

            </main>
        </div>
    );
}

export default Login;
