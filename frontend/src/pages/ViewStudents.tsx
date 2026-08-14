import { useEffect, useState } from "react";
import api from "../services/api";
// import "./ViewStudents.css";

interface Student {
  _id: string;
  name: string;
  email: string;
  role: string;
}

const ViewStudents = () => {
  const [students, setStudents] = useState<Student[]>([]);

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  // ==========================
  // Fetch Students
  // ==========================
  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/instructor/students", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStudents(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load students");
    }
  };

  // ==========================
  // Open Edit Modal
  // ==========================
  const handleEditClick = (student: Student) => {
    setSelectedStudentId(student._id);
    setEditName(student.name);
    setEditEmail(student.email);
    setShowEditModal(true);
  };

  // ==========================
  // Update Student
  // ==========================
  const handleUpdateStudent = async () => {
    if (!editName.trim() || !editEmail.trim()) {
      alert("Please fill all fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/instructor/students/${selectedStudentId}`,
        {
          name: editName,
          email: editEmail,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Student updated successfully");

      closeModal();
      fetchStudents();
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to update student");
    }
  };

  // ==========================
  // Delete Student
  // ==========================
  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this student?"))
      return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/instructor/students/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Student deleted successfully");

      fetchStudents();
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to delete student");
    }
  };

  // ==========================
  // Close Modal
  // ==========================
  const closeModal = () => {
    setShowEditModal(false);
    setSelectedStudentId("");
    setEditName("");
    setEditEmail("");
  };

  return (
    <div className="trainer-wrapper">
      <div className="trainer-container">

        <div className="trainer-header">
          <div className="trainer-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>

          <div>
            <h1 className="trainer-title">Student Management</h1>
            <p className="trainer-subtitle">
              View and manage all students
            </p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="trainer-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th style={{ width: "220px" }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.length > 0 ? (
                students.map((student) => (
                  <tr key={student._id}>
                    <td>
                      <strong>{student.name}</strong>
                    </td>

                    <td>{student.email}</td>

                    <td>
                      <span className="role-tag">{student.role}</span>
                    </td>

                    <td className="action-cell">
                      <button
                        className="action-btn edit"
                        onClick={() => handleEditClick(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="action-btn delete"
                        onClick={() => handleDelete(student._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4}>No students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Edit Student</h2>

            <div className="form-group">
              <label>Name</label>

              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
              />
            </div>

            <div className="modal-actions">
              <button
                className="action-btn edit"
                onClick={handleUpdateStudent}
              >
                Save Changes
              </button>

              <button
                className="action-btn cancel"
                onClick={closeModal}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewStudents;