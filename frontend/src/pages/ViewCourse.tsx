import { useEffect, useState } from "react";
import api from "../services/api";
import "./ViewCourses.css";

interface Instructor {
  _id: string;
  name: string;
  email?: string;
}

interface Student {
  _id: string;
  name: string;
  email: string;
}

interface Course {
  _id: string;
  title: string;
  price: number;
  instructor: Instructor | null;
  students?: Student[];
}

const ViewCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [students, setStudents] = useState<Student[]>([]);

  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [selectedInstructorId, setSelectedInstructorId] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [showStudentModal, setShowStudentModal] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const isAdmin = user.role === "admin";
  const isInstructor = user.role === "instructor";

  useEffect(() => {
    fetchCourses();

    if (isAdmin) {
      fetchInstructors();
    }

    if (isInstructor) {
      fetchStudents();
    }
  }, []);

  // =========================
  // FETCH COURSES
  // =========================

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/courses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(res.data);
      setCourses(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load courses");
    }
  };

  // =========================
  // FETCH INSTRUCTORS
  // =========================

  const fetchInstructors = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/admin/instructors", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("instructors:", res.data);
      setInstructors(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load instructors");
    }
  };

  // =========================
  // FETCH STUDENTS
  // =========================

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/instructor/students", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("students:", res.data);
      setStudents(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load students");
    }
  };

  // =========================
  // ADMIN - ASSIGN INSTRUCTOR
  // =========================

  const handleAssignInstructor = async () => {
    if (!selectedInstructorId) {
      alert("Please select an instructor");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/admin/assign-instructor/${selectedCourseId}`,
        {
          instructorId: selectedInstructorId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Instructor Assigned Successfully");

      setShowModal(false);
      setSelectedCourseId("");
      setSelectedInstructorId("");

      fetchCourses();
    } catch (error: any) {
      alert(
        error.response?.data?.message || "Assignment Failed"
      );
    }
  };

  // =========================
  // INSTRUCTOR - ASSIGN STUDENT
  // =========================

  const handleAssignStudent = async () => {
    if (!selectedStudentId) {
      alert("Please select a student");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await api.post(
        `/instructor/courses/${selectedCourseId}/assign-student`,
        {
          studentId: selectedStudentId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Student assigned successfully");

      setShowStudentModal(false);
      setSelectedCourseId("");
      setSelectedStudentId("");

      fetchCourses();
    } catch (error: any) {
      alert(
        error.response?.data?.message ||
          "Failed to assign student"
      );
    }
  };

  return (
    <div className="view-wrapper">
      <div className="view-container">

        {/* =========================
            HEADER
        ========================= */}

        <div className="view-header">
          <div className="view-icon">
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
            <h1 className="view-title">
              {isAdmin
                ? "Course Management"
                : "My Courses"}
            </h1>

            <p className="view-subtitle">
              {isAdmin
                ? "View and assign instructors to courses"
                : "View your assigned courses and manage students"}
            </p>
          </div>
        </div>

        {/* =========================
            TABLE
        ========================= */}

        <div className="table-wrapper">
          <table className="course-table">

            <thead>
              <tr>
                <th>Course</th>
                <th>Price</th>
                <th>Instructor</th>

                {isAdmin && <th>Action</th>}

                {isInstructor && (
                  <th>Students</th>
                )}
              </tr>
            </thead>

            <tbody>

              {courses.length > 0 ? (
                courses.map((course) => (

                  <tr key={course._id}>

                    <td>
                      <strong>
                        {course.title}
                      </strong>
                    </td>

                    <td>
                      ₹ {course.price}
                    </td>

                    <td>
                      {course.instructor ? (
                        <span className="instructor-tag">
                          {course.instructor.name}
                        </span>
                      ) : (
                        <span className="instructor-tag unassigned">
                          Not Assigned
                        </span>
                      )}
                    </td>

                    {/* ADMIN ACTION */}

                    {isAdmin && (
                      <td>

                        <button
                          className="action-btn"
                          onClick={() => {

                            setSelectedCourseId(
                              course._id
                            );

                            setSelectedInstructorId(
                              course.instructor?._id || ""
                            );

                            setShowModal(true);
                          }}
                        >
                          {course.instructor
                            ? "Change"
                            : "Assign"}
                        </button>

                      </td>
                    )}

                    {/* INSTRUCTOR ACTION */}

                    {isInstructor && (
                      <td>

                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >

                          <span>
                            {course.students?.length || 0}
                          </span>

                          <button
                            className="action-btn"
                            onClick={() => {

                              setSelectedCourseId(
                                course._id
                              );

                              setSelectedStudentId("");

                              setShowStudentModal(true);
                            }}
                          >
                            Assign Student
                          </button>

                        </div>

                      </td>
                    )}

                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan={
                      isAdmin ? 4 : 4
                    }
                    style={{
                      textAlign: "center",
                      padding: "30px",
                    }}
                  >
                    No courses found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>
        </div>

        {/* =========================
            ADMIN MODAL
        ========================= */}

        {isAdmin && showModal && (

          <div
            className="modal-overlay"
            onClick={() =>
              setShowModal(false)
            }
          >

            <div
              className="modal-content"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <h2 className="modal-title">
                Assign Instructor
              </h2>

              <p className="modal-sub">
                Select an instructor for the
                selected course.
              </p>

              <div className="modal-field">

                <label className="field-label">
                  INSTRUCTOR
                </label>

                <select
                  value={selectedInstructorId}
                  onChange={(e) =>
                    setSelectedInstructorId(
                      e.target.value
                    )
                  }
                  className="modal-select"
                >

                  <option value="">
                    Select Instructor
                  </option>

                  {instructors.map(
                    (inst) => (
                      <option
                        key={inst._id}
                        value={inst._id}
                      >
                        {inst.name}
                      </option>
                    )
                  )}

                </select>

              </div>

              <div className="modal-actions">

                <button
                  className="modal-btn primary"
                  disabled={
                    !selectedInstructorId
                  }
                  onClick={
                    handleAssignInstructor
                  }
                >
                  Save Assignment
                </button>

                <button
                  className="modal-btn secondary"
                  onClick={() => {

                    setShowModal(false);
                    setSelectedCourseId("");
                    setSelectedInstructorId("");

                  }}
                >
                  Cancel
                </button>

              </div>

            </div>

          </div>

        )}

        {/* =========================
            INSTRUCTOR - STUDENT MODAL
        ========================= */}

        {isInstructor && showStudentModal && (

          <div
            className="modal-overlay"
            onClick={() =>
              setShowStudentModal(false)
            }
          >

            <div
              className="modal-content"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <h2 className="modal-title">
                Assign Student
              </h2>

              <p className="modal-sub">
                Select a student to assign to
                this course.
              </p>

              <div className="modal-field">

                <label className="field-label">
                  STUDENT
                </label>

                <select
                  value={selectedStudentId}
                  onChange={(e) =>
                    setSelectedStudentId(
                      e.target.value
                    )
                  }
                  className="modal-select"
                >

                  <option value="">
                    Select Student
                  </option>

                  {students.map(
                    (student) => (
                      <option
                        key={student._id}
                        value={student._id}
                      >
                        {student.name} -{" "}
                        {student.email}
                      </option>
                    )
                  )}

                </select>

              </div>

              <div className="modal-actions">

                <button
                  className="modal-btn primary"
                  disabled={
                    !selectedStudentId
                  }
                  onClick={
                    handleAssignStudent
                  }
                >
                  Assign Student
                </button>

                <button
                  className="modal-btn secondary"
                  onClick={() => {

                    setShowStudentModal(false);
                    setSelectedCourseId("");
                    setSelectedStudentId("");

                  }}
                >
                  Cancel
                </button>

              </div>

            </div>

          </div>

        )}

      </div>
    </div>
  );
};

export default ViewCourses;