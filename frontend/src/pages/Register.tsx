import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from "../services/api";
import "./register.css";

const Register = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone_number: "",
        password: "",
        role: "student"
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const res = await api.post("/auth/register", form);

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            alert("Registration successful");
            navigate("/dashboard");
        } catch (error: any) {
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="register-wrapper">
            <div className="register-card">
                <div className="register-brand">
                    <div className="register-icon">👤</div>
                    <h2 className="register-title">Create an account</h2>
                    <p className="register-subtitle">Join our learning platform</p>
                </div>

                <div className="register-fields">
                    <div className="register-field">
                        <label>Full name</label>
                        <div className="input-wrapper">
                            <span className="input-icon">👤</span>
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                className="register-input"
                            />
                        </div>
                    </div>

                    <div className="register-field">
                        <label>Email address</label>
                        <div className="input-wrapper">
                            <span className="input-icon">✉</span>
                            <input
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="register-input"
                            />
                        </div>
                    </div>

                    <div className="register-field">
                        <label>Phone number</label>
                        <div className="input-wrapper">
                            <span className="input-icon">📞</span>
                            <input
                                type="tel"
                                name="phone_number"
                                placeholder="+1 (555) 000-0000"
                                value={form.phone_number}
                                onChange={handleChange}
                                required
                                className="register-input"
                            />
                        </div>
                    </div>

                    <div className="register-field">
                        <label>Password</label>
                        <div className="input-wrapper">
                            <span className="input-icon">🔒</span>
                            <input
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                value={form.password}
                                onChange={handleChange}
                                required
                                className="register-input"
                            />
                        </div>
                    </div>

                    <div className="register-field">
                        <label>Role</label>
                        <div className="input-wrapper">
                            <span className="input-icon">💼</span>
                            <span className="input-icon-right">▾</span>
                            <select
                                name="role"
                                value={form.role}
                                onChange={handleChange}
                                className="register-select"
                            >
                                <option value="student">Student</option>
                                <option value="instructor">Instructor</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    </div>
                </div>

                <button onClick={handleRegister} className="register-button">
                    Create account →
                </button>

                <p className="register-footer">
                    Already have an account?{" "}
                    <a onClick={() => navigate("/")}>Sign in</a>
                </p>
            </div>
        </div>
    );
};

export default Register;