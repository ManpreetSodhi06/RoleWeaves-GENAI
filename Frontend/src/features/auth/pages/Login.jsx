import React, { useState } from "react";
import "../auth.form.scss";
import "../../../style/button.scss";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import bearMascot from "../../../assets/Neon Coding Bear at Work.png";

const Login = () => {
    const { loading, handleLogin } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = await handleLogin({ email, password });

        console.log("Login result:", result);

        if (result) {
            navigate("/home");
        }
    };

    if (loading) {
        return (
            <main className="login-page">
                <div className="login-loading">
                    <h1>Loading.....</h1>
                </div>
            </main>
        );
    }

    return (
        <main className="login-page">
            <div className="login-card">

                <div className="login-brand">
                    <div className="brand-icon">
                        <i className="ri-graduation-cap-fill"></i>
                    </div>

                    <h2>
                        RoleWeaves<span>-GENAI</span>
                    </h2>
                </div>

                <div className="login-mascot">
                  <img
                    src={bearMascot}alt="RoleWeaves tech bear"  className="bear-mascot"
                    />
                </div>

                <div className="login-heading">
                    <h1>Welcome Back!</h1>
                    <p>Your next career level starts here.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="login-input-group">
                        <label htmlFor="email">Email</label>

                        <div className="login-input-wrapper">
                            <i className="ri-mail-line"></i>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="login-input-group">
                        <label htmlFor="password">Password</label>

                        <div className="login-input-wrapper">
                            <i className="ri-lock-password-line"></i>

                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="button primary-button login-submit"
                        disabled={loading}
                    >
                        Login
                        <i className="ri-arrow-right-line"></i>
                    </button>

                </form>

                <div className="login-register">
                    <p>
                        Don't have an account?{" "}
                        <Link to="/register">Register</Link>
                    </p>
                </div>

                <div className="login-decoration">
                    <span></span>
                    <i className="ri-sparkling-2-fill"></i>
                    <span></span>
                </div>

            </div>
        </main>
    );
};

export default Login;
