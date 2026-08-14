import { useEffect, useState } from "react";
import api from "../services/api";
import "./ViewMaterials.css";

interface Material {
  _id: string;
  title: string;
  description: string;
  fileName: string;
  fileUrl: string;
  course: {
    title: string;
  };
  createdAt?: string;
}

const ViewMaterials = () => {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedMaterialId, setSelectedMaterialId] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isInstructor = user.role === "instructor";

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    try {
      const endpoint = isInstructor ? "/materials/my-materials" : "/materials";
      const res = await api.get(endpoint);
      setMaterials(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const downloadMaterial = (fileUrl: string) => {
    const fullUrl = fileUrl.startsWith("http")
      ? fileUrl
      : `http://localhost:5000${fileUrl}`;
    window.open(fullUrl, "_blank");
  };

  const handleEditClick = (material: Material) => {
    setSelectedMaterialId(material._id);
    setEditTitle(material.title);
    setEditDescription(material.description || "");
    setShowEditModal(true);
  };

  const handleUpdateMaterial = async () => {
    if (!editTitle.trim()) {
      alert("Please enter a title");
      return;
    }

    try {
      await api.put(`/materials/${selectedMaterialId}`, {
        title: editTitle,
        description: editDescription,
      });
      alert("Material updated successfully");
      closeModal();
      fetchMaterials();
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to update material");
    }
  };

  const deleteMaterial = async (id: string) => {
    if (!window.confirm("Delete this material?")) return;

    try {
      await api.delete(`/materials/${id}`);
      alert("Material deleted successfully");
      fetchMaterials();
    } catch (error: any) {
      alert(error.response?.data?.message || "Failed to delete material");
    }
  };

  const closeModal = () => {
    setShowEditModal(false);
    setSelectedMaterialId("");
    setEditTitle("");
    setEditDescription("");
  };

  // Helper to determine file badge type based on file extension
  const getFileTypeInfo = (fileName: string) => {
    const ext = fileName.split(".").pop()?.toLowerCase() || "";
    if (["pdf"].includes(ext)) return { class: "pdf", label: "PDF" };
    if (["doc", "docx"].includes(ext)) return { class: "word", label: "DOC" };
    if (["ppt", "pptx"].includes(ext)) return { class: "ppt", label: "PPT" };
    if (["zip", "rar"].includes(ext)) return { class: "zip", label: "ZIP" };
    if (["png", "jpg", "jpeg", "webp"].includes(ext)) return { class: "image", label: "IMG" };
    return { class: "default", label: ext.toUpperCase() || "FILE" };
  };

  return (
    <div className="materials-wrapper">
      <div className="materials-container">
        {/* Page Header */}
        <div className="materials-header">
          <div className="header-left">
            <div className="header-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
              </svg>
            </div>
            <div>
              <h1 className="header-title">
                {isInstructor ? "My Study Materials" : "Study Materials"}
              </h1>
              <p className="header-subtitle">
                {isInstructor
                  ? "Manage and publish educational resources for your students"
                  : "Access and download course notes, assignments, and reference guides"}
              </p>
            </div>
          </div>
          <div className="header-stats">
            <span className="badge-count">
              {materials.length} {materials.length === 1 ? "Resource" : "Resources"}
            </span>
          </div>
        </div>

        {/* Main Content Card */}
        <div className="materials-card">
          <div className="materials-table-wrapper">
            <table className="materials-table">
              <thead>
                <tr>
                  <th>Material</th>
                  <th>Course</th>
                  <th>File Name</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {materials.map((material) => {
                  const fileType = getFileTypeInfo(material.fileName);
                  return (
                    <tr key={material._id}>
                      <td>
                        <div className="material-info-cell">
                          <div className={`file-type-badge ${fileType.class}`}>
                            {fileType.label}
                          </div>
                          <div className="material-details">
                            <span className="material-title">{material.title}</span>
                            {material.description && (
                              <span className="material-desc">{material.description}</span>
                            )}
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className="course-pill">
                          {material.course?.title || "General"}
                        </span>
                      </td>

                      <td>
                        <span className="file-name-text">{material.fileName}</span>
                      </td>

                      <td>
                        <div className="actions">
                          <button
                            className="btn-action btn-download"
                            onClick={() => downloadMaterial(material.fileUrl)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                              <polyline points="7 10 12 15 17 10"></polyline>
                              <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download
                          </button>

                          {isInstructor && (
                            <>
                              <button
                                className="btn-action btn-edit"
                                onClick={() => handleEditClick(material)}
                              >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                </svg>
                                Edit
                              </button>
                              <button
                                className="btn-action btn-delete"
                                onClick={() => deleteMaterial(material._id)}
                              >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="3 6 5 6 21 6"></polyline>
                                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                </svg>
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Empty State */}
            {materials.length === 0 && (
              <div className="empty-state-container">
                <div className="empty-state-icon">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                    <polyline points="13 2 13 9 20 9"></polyline>
                  </svg>
                </div>
                <h3 className="empty-state-title">No Study Materials Found</h3>
                <p className="empty-state-sub">
                  {isInstructor
                    ? "You haven't uploaded any study materials yet."
                    : "No materials are currently available for download."}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Edit Modal */}
        {showEditModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h2 className="modal-title">Edit Study Material</h2>
                <p className="modal-subtitle">Update resource title and description</p>
              </div>

              <div className="form-group">
                <label className="form-label">Material Title</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Enter title"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-textarea"
                  placeholder="Enter description"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="modal-actions">
                <button className="btn-secondary" onClick={closeModal}>
                  Cancel
                </button>
                <button className="btn-primary" onClick={handleUpdateMaterial}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewMaterials;