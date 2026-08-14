import { useState } from "react";
import api from "../services/api";
import "./CreateCourse.css";

const CreateCourse = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    thumbnail: "",
    price: "",
    // category: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.post("/courses", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Course created successfully");

      setForm({
        title: "",
        description: "",
        thumbnail: "",
        price: "",
        // category: "",
      });
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to create course");
    }
  };

  return (
    <div className="course-wrapper">
      <div className="course-container">
        {/* Decorative icon */}
        <div className="course-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>

        <h2 className="course-title">Create Course</h2>
        <p className="course-subtitle">Add a new course to the platform</p>

        <form onSubmit={handleCreate} className="course-form">
          <div className="form-field">
            <label className="field-label">COURSE TITLE</label>
            <input
              name="title"
              placeholder="Enter course title"
              value={form.title}
              onChange={handleChange}
              className="field-input"
              required
            />
          </div>

          <div className="form-field">
            <label className="field-label">DESCRIPTION</label>
            <textarea
              name="description"
              placeholder="Enter course description"
              value={form.description}
              onChange={handleChange}
              className="field-textarea"
              rows={4}
              required
            />
          </div>

          <div className="form-field">
            <label className="field-label">THUMBNAIL URL</label>
            <input
              name="thumbnail"
              placeholder="https://example.com/image.jpg"
              value={form.thumbnail}
              onChange={handleChange}
              className="field-input"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-field form-field-half">
              <label className="field-label">PRICE</label>
              <input
                name="price"
                type="number"
                placeholder="99.99"
                value={form.price}
                onChange={handleChange}
                className="field-input"
                required
              />
            </div>
            {/* <div className="form-field form-field-half">
              <label className="field-label">CATEGORY</label>
              <input
                name="category"
                placeholder="e.g. Programming"
                value={form.category}
                onChange={handleChange}
                className="field-input"
                required
              />
            </div> */}
          </div>

          <button type="submit" className="submit-btn">
            Create Course
            <span className="submit-btn-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;