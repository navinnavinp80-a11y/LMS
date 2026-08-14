import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Dashboard.css";

interface Course {
  _id: string;
  title: string;
  description: string;
  price: number;
  instructor?: { name: string };
}

interface StudyMaterial {
  _id: string;
  title: string;
  description?: string;
  fileName: string;
  fileUrl: string;
  course?: { title: string };
  createdAt?: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // Admin stats
  const [adminStats, setAdminStats] = useState({
    totalTrainers: 0,
    totalStudents: 0,
    totalCourses: 0,
    assignedCourses: 0,
  });

  // Instructor data
  const [instructorMaterials, setInstructorMaterials] = useState<StudyMaterial[]>([]);
  const [instructorCourses, setInstructorCourses] = useState<Course[]>([]);
  const [instructorStudentCount, setInstructorStudentCount] = useState(0);

  // Student data
  const [studentCourses, setStudentCourses] = useState<Course[]>([]);
  const [studentMaterials, setStudentMaterials] = useState<StudyMaterial[]>([]);

  useEffect(() => {
    if (user.role === "admin") {
      fetchAdminStats();
    } else if (user.role === "instructor") {
      fetchInstructorData();
    } else if (user.role === "student") {
      fetchStudentData();
    }
  }, [user.role]);

  // ================= ADMIN DATA =================
  const fetchAdminStats = async () => {
    try {
      const res = await api.get("/admin/dashboard-stats");
      setAdminStats({
        totalTrainers: res.data.totalTrainers || 0,
        totalStudents: res.data.totalStudents || 0,
        totalCourses: res.data.totalCourses || 0,
        assignedCourses: res.data.assignedCourses || 0,
      });
    } catch (error) {
      console.error("Failed to load admin stats:", error);
    }
  };

  // ================= INSTRUCTOR DATA =================
  const fetchInstructorData = async () => {
    try {
      const [materialsRes, coursesRes, studentsRes] = await Promise.allSettled([
        api.get("/materials/my-materials"),
        api.get("/courses"),
        api.get("/instructor/students"),
      ]);

      if (materialsRes.status === "fulfilled") {
        setInstructorMaterials(materialsRes.value.data || []);
      }
      if (coursesRes.status === "fulfilled") {
        setInstructorCourses(coursesRes.value.data || []);
      }
      if (studentsRes.status === "fulfilled") {
        setInstructorStudentCount(studentsRes.value.data?.length || 0);
      }
    } catch (error) {
      console.error("Failed to load instructor data:", error);
    }
  };

  // ================= STUDENT DATA =================
  const fetchStudentData = async () => {
    try {
      const [coursesRes, materialsRes] = await Promise.allSettled([
        api.get("/courses"),
        api.get("/materials"),
      ]);

      if (coursesRes.status === "fulfilled") {
        setStudentCourses(coursesRes.value.data || []);
      }
      if (materialsRes.status === "fulfilled") {
        setStudentMaterials(materialsRes.value.data || []);
      }
    } catch (error) {
      console.error("Failed to load student data:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const downloadMaterial = (fileUrl: string) => {
    const fullUrl = fileUrl.startsWith("http")
      ? fileUrl
      : `http://localhost:5000${fileUrl}`;
    window.open(fullUrl, "_blank");
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h2>LMS</h2>
        </div>

        {/* Admin Navigation */}
        {user.role === "admin" && (
          <ul className="sidebar-menu">
            <li onClick={() => navigate("/dashboard")}>Dashboard</li>
            <li>Analytics</li>
            <li onClick={() => navigate("/admin/view-trainers")}>Trainer Management</li>
            <li onClick={() => navigate("/instructor/view-students")}>Student Management</li>
            <li onClick={() => navigate("/admin/view-course")}>Course Management</li>
            <li>Categories</li>
            <li>Enrollments</li>
            <li>Reports</li>
            <li>Notifications</li>
            <li>Settings</li>
            <li className="logout-menu" onClick={handleLogout}>Logout</li>
          </ul>
        )}

        {/* Instructor Navigation */}
        {user.role === "instructor" && (
          <ul className="sidebar-menu">
            <li onClick={() => navigate("/dashboard")}>Dashboard</li>
            <li onClick={() => navigate("/instructor/view-course")}>My Courses</li>
            <li onClick={() => navigate("/instructor/create-student")}>Create Student</li>
            <li onClick={() => navigate("/instructor/view-students")}>View Students</li>
            <li onClick={() => navigate("/instructor/upload-material")}>Upload Study Material</li>
            <li onClick={() => navigate("/instructor/view-materials")}>View My Materials</li>
            <li className="logout-menu" onClick={handleLogout}>Logout</li>
          </ul>
        )}

        {/* Student Navigation */}
        {user.role === "student" && (
          <ul className="sidebar-menu">
            <li onClick={() => navigate("/dashboard")}>Dashboard</li>
            <li onClick={() => navigate("/admin/view-course")}>Enrolled Courses</li>
            <li onClick={() => navigate("/instructor/view-materials")}>Download Materials</li>
            <li>Progress</li>
            <li className="logout-menu" onClick={handleLogout}>Logout</li>
          </ul>
        )}
      </aside>

      {/* Main Dashboard Content */}
      <main className="main-content">
        {/* Top Header */}
        <div className="topbar">
          <div>
            <h1 className="page-title">LMS Dashboard</h1>
            <p className="page-subtitle">Learning Management System</p>
          </div>

          <div className="user-info">
            <h3>Welcome, {user.name || "User"}</h3>
            <span className="role-badge">{user.role}</span>
          </div>
        </div>

        {/* ================= ADMIN DASHBOARD ================= */}
        {user.role === "admin" && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Trainers</h3>
                <h1>{adminStats.totalTrainers}</h1>
              </div>
              <div className="stat-card">
                <h3>Total Students</h3>
                <h1>{adminStats.totalStudents}</h1>
              </div>
              <div className="stat-card">
                <h3>Total Courses</h3>
                <h1>{adminStats.totalCourses}</h1>
              </div>
              <div className="stat-card">
                <h3>Assigned Courses</h3>
                <h1>{adminStats.assignedCourses}</h1>
              </div>
            </div>

            <h2 className="section-title">Quick Actions</h2>
            <div className="actions-grid">
              <div className="action-card" onClick={() => navigate("/admin/create-instructor")}>
                <h3>Create Trainer</h3>
                <p>Add a new instructor to the platform</p>
              </div>

              <div className="action-card" onClick={() => navigate("/admin/view-trainers")}>
                <h3>View Trainers</h3>
                <p>Manage existing trainers & instructors</p>
              </div>

              <div className="action-card" onClick={() => navigate("/admin/create-course")}>
                <h3>Create Course</h3>
                <p>Add a new course curriculum</p>
              </div>

              <div className="action-card" onClick={() => navigate("/admin/view-course")}>
                <h3>View Courses</h3>
                <p>Manage and assign course instructors</p>
              </div>
            </div>
          </>
        )}

        {/* ================= INSTRUCTOR DASHBOARD ================= */}
        {user.role === "instructor" && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Uploaded Materials</h3>
                <h1>{instructorMaterials.length}</h1>
              </div>
              <div className="stat-card">
                <h3>My Courses</h3>
                <h1>{instructorCourses.length}</h1>
              </div>
              <div className="stat-card">
                <h3>Recent Uploads</h3>
                <h1>{instructorMaterials.slice(0, 5).length}</h1>
              </div>
              <div className="stat-card">
                <h3>Total Students</h3>
                <h1>{instructorStudentCount}</h1>
              </div>
            </div>

            <h2 className="section-title">Quick Actions</h2>
            <div className="actions-grid">
              <div className="action-card" onClick={() => navigate("/instructor/upload-material")}>
                <h3>Upload Material</h3>
                <p>Upload study notes, PDFs, and resources</p>
              </div>

              <div className="action-card" onClick={() => navigate("/instructor/view-materials")}>
                <h3>View My Materials</h3>
                <p>Manage and edit your uploaded materials</p>
              </div>

              <div className="action-card" onClick={() => navigate("/instructor/create-student")}>
                <h3>Create Student</h3>
                <p>Register new students for your courses</p>
              </div>

              <div className="action-card" onClick={() => navigate("/instructor/view-students")}>
                <h3>View Students</h3>
                <p>View and manage registered students</p>
              </div>
            </div>

            <div className="activity-section">
              <h2 className="section-title">Recent Uploads</h2>
              <div className="activity-card">
                {instructorMaterials.length > 0 ? (
                  instructorMaterials.slice(0, 5).map((mat) => (
                    <p key={mat._id}>
                      📄 <strong>{mat.title}</strong> - {mat.fileName} ({mat.course?.title || "Course"})
                    </p>
                  ))
                ) : (
                  <p>No materials uploaded yet.</p>
                )}
              </div>
            </div>
          </>
        )}

        {/* ================= STUDENT DASHBOARD ================= */}
        {user.role === "student" && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Enrolled Courses</h3>
                <h1>{studentCourses.length}</h1>
              </div>
              <div className="stat-card">
                <h3>Study Materials</h3>
                <h1>{studentMaterials.length}</h1>
              </div>
              <div className="stat-card">
                <h3>Progress</h3>
                <h1>100%</h1>
              </div>
              <div className="stat-card">
                <h3>Certificates</h3>
                <h1>0</h1>
              </div>
            </div>

            <h2 className="section-title">Enrolled Courses</h2>
            <div className="actions-grid">
              {studentCourses.length > 0 ? (
                studentCourses.map((course) => (
                  <div className="action-card" key={course._id}>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <p style={{ marginTop: "8px", fontWeight: "bold" }}>
                      Instructor: {course.instructor?.name || "Assigned"}
                    </p>
                  </div>
                ))
              ) : (
                <p>No enrolled courses available.</p>
              )}
            </div>

            <div className="activity-section">
              <h2 className="section-title">Download Study Materials</h2>
              <div className="activity-card">
                {studentMaterials.length > 0 ? (
                  studentMaterials.map((mat) => (
                    <p
                      key={mat._id}
                      style={{ cursor: "pointer", display: "flex", justifyContent: "space-between" }}
                      onClick={() => downloadMaterial(mat.fileUrl)}
                    >
                      <span>
                        📚 <strong>{mat.title}</strong> ({mat.fileName})
                      </span>
                      <span style={{ color: "#2563eb", fontWeight: "bold" }}>Download ⬇</span>
                    </p>
                  ))
                ) : (
                  <p>No study materials available for download.</p>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;