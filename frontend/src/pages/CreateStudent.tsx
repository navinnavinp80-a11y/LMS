import { useState } from "react";
import api from "../services/api";
import "./CreateStudent.css";

const CreateStudent = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [credentials, setCredentials] = useState<any>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await api.post("/instructor/create-student", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCredentials(res.data.loginCredentials);
      alert("Student created successfully");

      setForm({
        name: "",
        email: "",
        password: "",
      });
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to create student");
    }
  };

  return (
    <div className="student-wrapper">
      <div className="student-container">
        {/* Decorative icon */}
        <div className="student-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>

        <h2 className="student-title">Create Student</h2>
        <p className="student-subtitle">Add a new student to your course</p>

        <form onSubmit={handleCreate} className="student-form">
          <div className="form-field">
            <label className="field-label">FULL NAME</label>
            <input
              name="name"
              placeholder="Student Name"
              value={form.name}
              onChange={handleChange}
              className="field-input"
              required
            />
          </div>

          <div className="form-field">
            <label className="field-label">EMAIL</label>
            <input
              name="email"
              type="email"
              placeholder="Student Email"
              value={form.email}
              onChange={handleChange}
              className="field-input"
              required
            />
          </div>

          <div className="form-field">
            <label className="field-label">PASSWORD</label>
            <input
              name="password"
              type="text"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="field-input"
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Create Student
            <span className="submit-btn-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        </form>

        {credentials && (
          <div className="credentials-box">
            <h3 className="credentials-title">✅ Student Login Credentials</h3>
            <p><strong>Email:</strong> {credentials.email}</p>
            <p><strong>Password:</strong> {credentials.password}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateStudent;