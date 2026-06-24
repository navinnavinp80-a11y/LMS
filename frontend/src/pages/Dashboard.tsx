import "./dashboard.css";  
import "./Dashboard.css"

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-container">
        {/* Header area */}
        <div className="dashboard-header">
          <div className="dashboard-brand">
            <div className="dashboard-icon">📚</div>
            <h1 className="dashboard-title">LMS Dashboard</h1>
          </div>
          <div className="dashboard-user">
            <span className="dashboard-greeting">Welcome, {user.name || "User"}</span>
            <span className="dashboard-role">{user.role || "Guest"}</span>
          </div>
        </div>

        {/* Role‑specific content */}
        {user.role === "student" && (
          <div className="dashboard-role-section">
            <h2 className="role-title">🎓 Student Dashboard</h2>
            <p className="role-description">Browse courses, enroll, and track your progress.</p>
            <div className="dashboard-actions">
              <button className="dashboard-btn primary">View Courses</button>
              <button className="dashboard-btn secondary">My Enrolled Courses</button>
            </div>
          </div>
        )}

        {user.role === "instructor" && (
          <div className="dashboard-role-section">
            <h2 className="role-title">👨‍🏫 Instructor Dashboard</h2>
            <p className="role-description">Create and manage your courses.</p>
            <div className="dashboard-actions">
              <button className="dashboard-btn primary">My Courses</button>
              <button className="dashboard-btn secondary">Add Students</button>
            </div>
          </div>
        )}

        {user.role === "admin" && (
          <div className="dashboard-role-section">
            <h2 className="role-title">⚙️ Admin Dashboard</h2>
            <p className="role-description">Manage users, courses, and platform data.</p>
            <div className="dashboard-actions">
              <button className="dashboard-btn primary">Manage Users</button>
              <button className="dashboard-btn secondary">Manage Courses</button>
            </div>
          </div>
        )}

        {/* Optional: a footer or logout link */}
        <div className="dashboard-footer">
          <a href="/" className="dashboard-logout">Logout</a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;