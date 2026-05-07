import { useState, useEffect } from "react";

function AdminPanel() {

  // ===== USERS =====
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || [
      {
        username: "mainAdmin",
        password: "admin123",
        role: "admin",
        active: true
      }
    ]
  );

  // ===== EMPLOYER REQUESTS =====
  const [employers, setEmployers] = useState(
    JSON.parse(localStorage.getItem("employerRequests")) || []
  );

  // ===== SEARCH =====
  const [projectSearch, setProjectSearch] = useState("");

  // ===== ERROR =====
  const [flagError, setFlagError] = useState("");

  // ===== COURSES =====
  const [courses, setCourses] = useState(
    JSON.parse(localStorage.getItem("courses")) || []
  );

  // ===== PROJECTS =====
  const [projects, setProjects] = useState(
    JSON.parse(localStorage.getItem("projects")) || []
  );

  // ===== APPEALS =====
  const [appeals, setAppeals] = useState(
    JSON.parse(localStorage.getItem("appeals")) || []
  );

  // ===== LINK REQUESTS =====
  const [linkRequests, setLinkRequests] = useState(
    JSON.parse(localStorage.getItem("linkRequests")) || []
  );

  // ===== ADMIN INPUTS =====
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  // ===== COURSE INPUTS =====
  const [courseName, setCourseName] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // ===== FLAG =====
  const [flagReason, setFlagReason] = useState("");

  // ===== SAVE TO LOCAL STORAGE =====
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(
      "linkRequests",
      JSON.stringify(linkRequests)
    );
  }, [linkRequests]);

  // ===== EMPLOYER REQUEST =====
  function updateStatus(index, status) {

    let updated = [...employers];

    updated[index].status = status;

    setEmployers(updated);

    localStorage.setItem(
      "employerRequests",
      JSON.stringify(updated)
    );
  }

  // ===== CREATE ADMIN =====
  function createAdmin() {

    if (!adminUsername || !adminPassword) {
      alert("Please fill all fields");
      return;
    }

    const exists = users.some(
      (u) => u.username === adminUsername
    );

    if (exists) {
      alert("Username already exists");
      return;
    }

    const newAdmin = {
      username: adminUsername,
      password: adminPassword,
      role: "admin",
      active: true
    };

    setUsers([...users, newAdmin]);

    setAdminUsername("");
    setAdminPassword("");
  }

  // ===== ACTIVATE / DEACTIVATE USER =====
  function toggleUser(index) {

    let updated = [...users];

    updated[index].active =
      !updated[index].active;

    setUsers(updated);
  }

  // ===== SAVE COURSE =====
  function saveCourse() {

    if (!courseName || !courseCode) {
      alert("Fill all fields");
      return;
    }

    let updated = [...courses];

    if (editIndex !== null) {

      updated[editIndex] = {
        name: courseName,
        code: courseCode
      };

    } else {

      updated.push({
        name: courseName,
        code: courseCode
      });
    }

    setCourses(updated);

    setCourseName("");
    setCourseCode("");
    setEditIndex(null);
  }

  // ===== EDIT COURSE =====
  function editCourse(index) {

    setCourseName(courses[index].name);

    setCourseCode(courses[index].code);

    setEditIndex(index);
  }

  // ===== DELETE COURSE =====
  function deleteCourse(index) {

    const updated = courses.filter(
      (_, i) => i !== index
    );

    setCourses(updated);
  }

  // ===== LINK REQUEST =====
  function handleRequest(index, decision) {

    let updated = [...linkRequests];

    updated[index].status = decision;

    setLinkRequests(updated);

    const notifications =
      JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push({
      id: Date.now(),
      to: "admin",
      message:
        `New ${decision} link request from ${updated[index].instructorEmail}`,
      read: false,
      date: new Date().toLocaleString()
    });

    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );
  }

  // ===== FLAG PROJECT =====
  function flagProject(projectId) {

    if (!flagReason.trim()) {

      setFlagError(
        "Please enter a reason before flagging."
      );

      return;
    }

    let updated = [...projects];

    const projectIndex = updated.findIndex(
      (p) => p.id === projectId
    );

    updated[projectIndex] = {
      ...updated[projectIndex],
      flagged: true,
      active: false,
      reason: flagReason
    };

    setProjects(updated);

    localStorage.setItem(
      "projects",
      JSON.stringify(updated)
    );

    const flaggedProject =
      updated[projectIndex];

    const notifications =
      JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push({
      id: Date.now(),
      to: flaggedProject.userEmail,
      message:
        `Your project "${flaggedProject.title}" was flagged and deactivated. Reason: ${flagReason}`,
      read: false,
      date: new Date().toLocaleString()
    });

    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );

    setFlagReason("");
    setFlagError("");
  }

  // ===== APPROVE APPEAL =====
  function approveAppeal(index) {

    let updatedAppeals = [...appeals];

    updatedAppeals[index].status = "approved";

    setAppeals(updatedAppeals);

    localStorage.setItem(
      "appeals",
      JSON.stringify(updatedAppeals)
    );

    let updatedProjects = [...projects];

    const projectIndex =
      updatedProjects.findIndex(
        (p) =>
          p.id === updatedAppeals[index].projectId
      );

    if (projectIndex !== -1) {

      updatedProjects[projectIndex].flagged = false;

      updatedProjects[projectIndex].active = true;

      updatedProjects[projectIndex].reason = "";

      updatedProjects[projectIndex].appeal = "";

      updatedProjects[projectIndex].appealStatus =
        "approved";
    }

    setProjects(updatedProjects);

    localStorage.setItem(
      "projects",
      JSON.stringify(updatedProjects)
    );
  }

  // ===== REJECT APPEAL =====
  function rejectAppeal(index) {

    let updatedAppeals = [...appeals];

    updatedAppeals[index].status = "rejected";

    setAppeals(updatedAppeals);

    localStorage.setItem(
      "appeals",
      JSON.stringify(updatedAppeals)
    );
  }

  // ===== TOGGLE PROJECT =====
  function toggleProject(projectId) {

    let updated = [...projects];

    const projectIndex = updated.findIndex(
      (p) => p.id === projectId
    );

    updated[projectIndex].active =
      !updated[projectIndex].active;

    setProjects(updated);

    localStorage.setItem(
      "projects",
      JSON.stringify(updated)
    );
  }

  return (
    <div style={styles.container}>

      {/* ===== USERS ===== */}
      <div style={styles.section}>

        <div style={styles.headerRow}>
          <h2>Users Management</h2>

          <span style={styles.count}>
            {users.length} Users
          </span>
        </div>

        {["student", "instructor", "employer", "admin"].map((role) => {

          const roleUsers = users.filter(
            (u) => u.role === role
          );

          return (
            <div key={role}>

              <h3 style={styles.roleTitle}>
                {role.toUpperCase()}
              </h3>

              {roleUsers.length === 0 ? (
                <p style={styles.empty}>
                  No {role}s found
                </p>
              ) : (
                roleUsers.map((u, i) => (

                  <div key={i} style={styles.userCard}>

                    <div>
                      <h4>
                        {u.firstName || u.username}
                      </h4>

                      <p>{u.email || "No email"}</p>
                    </div>

                    <div style={styles.userActions}>

                      <span
                        style={{
                          ...styles.status,
                          background:
                            u.active
                              ? "#dcfce7"
                              : "#fee2e2",
                          color:
                            u.active
                              ? "#166534"
                              : "#991b1b"
                        }}
                      >
                        {u.active
                          ? "Active"
                          : "Inactive"}
                      </span>

                      <button
                        style={styles.actionBtn}
                        onClick={() => toggleUser(i)}
                      >
                        {u.active
                          ? "Deactivate"
                          : "Activate"}
                      </button>

                    </div>
                  </div>
                ))
              )}
            </div>
          );
        })}
      </div>

      {/* ===== CREATE ADMIN ===== */}
      <div style={styles.section}>

        <h2>Create Admin</h2>

        <input
          style={styles.input}
          placeholder="Username"
          value={adminUsername}
          onChange={(e) =>
            setAdminUsername(e.target.value)
          }
        />

        <input
          style={styles.input}
          placeholder="Password"
          value={adminPassword}
          onChange={(e) =>
            setAdminPassword(e.target.value)
          }
        />

        <button
          style={styles.button}
          onClick={createAdmin}
        >
          Create Admin
        </button>
      </div>

      {/* ===== FLAG PROJECTS ===== */}
      <div style={styles.section}>

        <div style={styles.headerRow}>
          <h2>Flag Projects</h2>

          <span style={styles.count}>
            {projects.length} Projects
          </span>
        </div>

        <input
          style={styles.input}
          placeholder="Search by project title or course..."
          value={projectSearch}
          onChange={(e) =>
            setProjectSearch(e.target.value)
          }
        />

        {flagError && (
          <p style={styles.errorText}>
            {flagError}
          </p>
        )}

        {projectSearch.trim() === "" ? (

          <p style={styles.empty}>
            Search for a project or course
          </p>

        ) : (

          projects
            .filter((p) => {

              const title =
                p.title?.toLowerCase() || "";

              const course =
                p.courseName?.toLowerCase() || "";

              return (
                title.includes(
                  projectSearch.toLowerCase()
                ) ||
                course.includes(
                  projectSearch.toLowerCase()
                )
              );
            })
            .map((p) => (

              <div
                key={p.id}
                style={styles.projectCard}
              >

                <div style={styles.projectTop}>

                  <div>
                    <h3>{p.title}</h3>

                    <p style={styles.courseText}>
                      {p.courseName || "No Course"}
                    </p>
                  </div>

                  <span
                    style={{
                      ...styles.projectStatus,
                      background:
                        p.flagged
                          ? "#fee2e2"
                          : p.active === false
                          ? "#fef3c7"
                          : "#dcfce7",

                      color:
                        p.flagged
                          ? "#991b1b"
                          : p.active === false
                          ? "#92400e"
                          : "#166534"
                    }}
                  >
                    {p.flagged
                      ? "Flagged"
                      : p.active === false
                      ? "Deactivated"
                      : "Active"}
                  </span>

                </div>

                {p.reason && (
                  <p style={styles.reason}>
                    <b>Reason:</b> {p.reason}
                  </p>
                )}

                {!p.flagged && (
                  <>
                    <textarea
                      style={styles.textarea}
                      placeholder="Enter reason for flagging..."
                      value={flagReason}
                      onChange={(e) =>
                        setFlagReason(e.target.value)
                      }
                    />

                    <button
                      style={styles.flagBtn}
                      onClick={() =>
                        flagProject(p.id)
                      }
                    >
                      Flag Project
                    </button>
                  </>
                )}

                <button
                  style={styles.button}
                  onClick={() =>
                    toggleProject(p.id)
                  }
                >
                  {p.active === false
                    ? "Activate Project"
                    : "Deactivate Project"}
                </button>

              </div>
            ))
        )}

      </div>

      {/* ===== APPEALS ===== */}
      <div style={styles.section}>

        <h2>Student Appeals</h2>

        {appeals.length === 0 ? (
          <p style={styles.empty}>
            No appeals
          </p>
        ) : (
          appeals.map((a, i) => (

            <div key={i} style={styles.card}>

              <h4>{a.projectTitle}</h4>

              <p>
                <b>Student:</b> {a.studentEmail}
              </p>

              <p>
                <b>Appeal:</b> {a.message}
              </p>

              <p>
                <b>Status:</b> {a.status}
              </p>

              {a.status === "pending" && (
                <div style={styles.courseBtns}>

                  <button
                    style={styles.editBtn}
                    onClick={() =>
                      approveAppeal(i)
                    }
                  >
                    Approve
                  </button>

                  <button
                    style={styles.deleteBtn}
                    onClick={() =>
                      rejectAppeal(i)
                    }
                  >
                    Reject
                  </button>

                </div>
              )}

            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default AdminPanel;
const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "25px",
    padding: "40px",
    fontFamily: "Segoe UI",
    background: "#f4f6fb",
    minHeight: "100vh"
  },

  section: {
    background: "white",
    padding: "25px",
    borderRadius: "16px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)"
  },

  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px"
  },

  count: {
    background: "#ede9fe",
    color: "#6d28d9",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600"
  },

  roleTitle: {
    marginTop: "20px",
    marginBottom: "10px",
    color: "#7c3aed"
  },

  userCard: {
    background: "#f8fafc",
    padding: "15px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
    border: "1px solid #e5e7eb"
  },

  userActions: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  status: {
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600"
  },

  actionBtn: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "8px",
    background: "#7c3aed",
    color: "white",
    cursor: "pointer"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none"
  },

  button: {
    width: "100%",
    padding: "12px",
    background:
      "linear-gradient(135deg, #7b5cf0, #5a8dee)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  courseCard: {
    background: "#f8fafc",
    padding: "15px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "12px",
    border: "1px solid #e5e7eb"
  },

  courseBtns: {
    display: "flex",
    gap: "10px"
  },

  editBtn: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px",
    background: "#3b82f6",
    color: "white",
    cursor: "pointer"
  },
  errorText: {
  color: "#dc2626",
  marginBottom: "15px",
  fontSize: "14px",
  fontWeight: "500"
},

projectCard: {
  background: "#f8fafc",
  border: "1px solid #e5e7eb",
  borderRadius: "14px",
  padding: "18px",
  marginTop: "15px"
},

projectTop: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
},

projectStatus: {
  padding: "6px 14px",
  borderRadius: "20px",
  fontSize: "13px",
  fontWeight: "600"
},

courseText: {
  color: "#6b7280",
  fontSize: "14px",
  marginTop: "-5px"
},

textarea: {
  width: "100%",
  minHeight: "90px",
  marginTop: "15px",
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #d1d5db",
  resize: "none",
  outline: "none",
  fontFamily: "Segoe UI"
},

flagBtn: {
  marginTop: "12px",
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius: "10px",
  background: "#ef4444",
  color: "white",
  fontWeight: "600",
  cursor: "pointer"
},

reason: {
  marginTop: "10px",
  color: "#991b1b",
  background: "#fef2f2",
  padding: "10px",
  borderRadius: "10px"
},

  deleteBtn: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px",
    background: "#ef4444",
    color: "white",
    cursor: "pointer"
  },

  card: {
    background: "#f9f9fc",
    padding: "15px",
    marginTop: "12px",
    borderRadius: "10px",
    border: "1px solid #eee"
  },

  empty: {
    color: "#999",
    fontStyle: "italic",
    marginTop: "12px"
  }
};