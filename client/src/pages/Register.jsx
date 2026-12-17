
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/auth/register", {
                name,
                email,
                password
            });

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Registration failed"
            );
        }
    };

    return (
        <div className="auth-page">

            <header className="auth-header">
                <h1>Smart Study Planner</h1>
                <p>Start planning your learning journey today.</p>
            </header>

            <main className="auth-container">

                <section className="auth-card">

                    <div className="auth-heading">
                        <h2>Create Your Account</h2>
                        <p>Join us and organize your study schedule</p>
                    </div>

                    <form onSubmit={handleRegister}>

                        <div className="auth-field">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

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
                                    placeholder="Create a password"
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
                            Create Account
                        </button>

                    </form>

                    <div className="auth-footer">
                        <p>Already have an account?</p>

                        <button
                            type="button"
                            className="auth-link"
                            onClick={() => navigate("/login")}
                        >
                            Login Here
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

export default Register;
