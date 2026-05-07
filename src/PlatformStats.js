import { useNavigate } from "react-router-dom";

function PlatformStats() {

  const navigate = useNavigate();

  // 🔥 GET DATA
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const projects = JSON.parse(localStorage.getItem("projects")) || [];
  const courses =
    JSON.parse(localStorage.getItem("courses")) || [];

  // 🔥 COUNTS
  const totalUsers = users.length;

  const totalStudents = users.filter(
    (u) => u.role === "student"
  ).length;

  const totalEmployers = users.filter(
    (u) => u.role === "employer"
  ).length;

  const totalInstructors = users.filter(
    (u) => u.role === "instructor"
  ).length;

  const totalAdmins = users.filter(
    (u) => u.role === "admin"
  ).length;

  const totalProjects = projects.length;
  const totalCourses = courses.length;

  return (
    <div style={styles.container}>

      {/* LEFT SIDE */}
      <div style={styles.left}>
        <h2>Platform Statistics</h2>

        {/* USERS */}
        <div style={styles.card}>
          <h3>Total Users</h3>

          <p style={styles.big}>{totalUsers}</p>

          <div style={styles.subBox}>
            <span>Students: {totalStudents}</span>
            <span>Employers: {totalEmployers}</span>
            <span>Instructors: {totalInstructors}</span>
            <span>Admins: {totalAdmins}</span>
          </div>
        </div>

        {/* PROJECTS */}
        <div style={styles.card}>
          <h3>Total Projects</h3>

          <p style={styles.big}>{totalProjects}</p>
        </div>

        {/* COURSES */}
        <div style={styles.card}>
          <h3>Total Courses</h3>

          <p style={styles.big}>{totalCourses}</p>
        </div>

        <button
          style={styles.back}
          onClick={() => navigate("/dashboard")}
        >
          Back
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>

        <h2>All Users</h2>

        <div style={styles.usersContainer}>

          {users.length === 0 ? (
            <p>No users found</p>
          ) : (
            users.map((u, i) => (
              <div key={i} style={styles.userCard}>

                <div>
                  <h3>
                    {u.firstName} {u.lastName}
                  </h3>

                  <p>{u.email}</p>
                </div>

                <span style={styles.role}>
                  {u.role}
                </span>

              </div>
            ))
          )}

        </div>
      </div>
    </div>
  );
}

export default PlatformStats;

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Segoe UI"
  },

  left: {
    width: "30%",
    background: "#1e2a38",
    color: "white",
    padding: "30px",
    overflowY: "auto"
  },

  right: {
    width: "70%",
    padding: "30px",
    background: "#f4f6f9",
    overflowY: "auto"
  },

  card: {
    background: "#2c3e50",
    padding: "18px",
    borderRadius: "12px",
    marginTop: "20px"
  },

  big: {
    fontSize: "32px",
    fontWeight: "bold",
    marginTop: "10px"
  },

  subBox: {
    marginTop: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    color: "#ddd"
  },

  usersContainer: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  userCard: {
    background: "white",
    padding: "18px",
    borderRadius: "14px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
  },

  role: {
    background: "#8b5cf6",
    color: "white",
    padding: "8px 14px",
    borderRadius: "20px",
    fontSize: "14px"
  },

  back: {
    marginTop: "25px",
    padding: "12px",
    width: "100%",
    border: "none",
    borderRadius: "10px",
    background: "#6a85f1",
    color: "white",
    cursor: "pointer"
  }
};