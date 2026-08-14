import { useEffect, useState } from "react";
import api from "../services/api";
import "./UploadMatrial.css"

interface Course {
  _id: string;
  title: string;
}

const UploadMaterial = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [course, setCourse] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await api.get("/courses");

      setCourses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      return alert("Please select a file");
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("course", course);
    formData.append("file", file);

    try {
      await api.post("/materials/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Material uploaded successfully");

      setTitle("");
      setDescription("");
      setCourse("");
      setFile(null);
    } catch (error: any) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div className="upload-container">

      <div className="upload-card">

        <h2>Upload Study Material</h2>

        <form onSubmit={handleUpload}>

          <input
            type="text"
            placeholder="Material Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          >
            <option value="">Select Course</option>

            {courses.map((course) => (
              <option key={course._id} value={course._id}>
                {course.title}
              </option>
            ))}
          </select>

          <input
            type="file"
            onChange={(e) =>
              setFile(e.target.files ? e.target.files[0] : null)
            }
            required
          />

          <button type="submit">
            Upload Material
          </button>

        </form>

      </div>

    </div>
  );
};

export default UploadMaterial;