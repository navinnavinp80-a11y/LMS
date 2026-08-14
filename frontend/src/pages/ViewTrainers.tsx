import { useEffect, useState } from "react";
import api from "../services/api";
import "./ViewTrainers.css";

interface Trainer {
  _id: string;
  name: string;
  email: string;
  role: string;
}

const ViewTrainers = () => {
  const [trainers, setTrainers] = useState<Trainer[]>([]);

  // Edit Modal States
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTrainerId, setSelectedTrainerId] = useState("");
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    fetchTrainers();
  }, []);

  // ==========================
  // Fetch All Trainers
  // ==========================
  const fetchTrainers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/admin/instructors", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTrainers(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load trainers");
    }
  };

  // ==========================
  // Open Edit Modal
  // ==========================
  const handleEditClick = (trainer: Trainer) => {
    setSelectedTrainerId(trainer._id);
    setEditName(trainer.name);
    setEditEmail(trainer.email);
    setShowEditModal(true);
  };

  // ==========================
  // Update Trainer
  // ==========================
  const handleUpdateTrainer = async () => {
    if (!editName.trim() || !editEmail.trim()) {
      alert("Please fill all fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/admin/update-instructor/${selectedTrainerId}`,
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

      alert("Trainer updated successfully");

      closeModal();
      fetchTrainers();
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to update trainer");
    }
  };

  // ==========================
  // Delete Trainer
  // ==========================
  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this trainer?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/admin/delete-instructor/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Trainer deleted successfully");

      fetchTrainers();
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to delete trainer");
    }
  };

  // ==========================
  // Close Modal
  // ==========================
  const closeModal = () => {
    setShowEditModal(false);
    setSelectedTrainerId("");
    setEditName("");
    setEditEmail("");
  };

  return (
    <div className="trainer-wrapper">
      <div className="trainer-container">

        {/* Header */}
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
            <h1 className="trainer-title">Trainer Management</h1>
            <p className="trainer-subtitle">
              View and manage all trainers on the platform
            </p>
          </div>
        </div>

        {/* Table */}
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
              {trainers.length > 0 ? (
                trainers.map((trainer) => (
                  <tr key={trainer._id}>
                    <td>
                      <strong>{trainer.name}</strong>
                    </td>

                    <td>{trainer.email}</td>

                    <td>
                      <span className="role-tag">{trainer.role}</span>
                    </td>

                    <td className="action-cell">
                      <button
                        className="action-btn edit"
                        onClick={() => handleEditClick(trainer)}
                      >
                        Edit
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => handleDelete(trainer._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4}>No trainers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Edit Trainer</h2>

            <div className="form-group">
              <label>Name</label>

              <input placeholder="."
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input placeholder="."
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
              />
            </div>

            <div className="modal-actions">
              <button
                className="action-btn edit"
                onClick={handleUpdateTrainer}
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

export default ViewTrainers;