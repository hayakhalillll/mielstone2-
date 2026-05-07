import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import { FaProjectDiagram, FaBriefcase, FaStar, FaChartBar } from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("name");
  const [results, setResults] = useState([]);
useEffect(() => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const allNotifications =
    JSON.parse(localStorage.getItem("notifications")) || [];

  // ✅ only show MY notifications
  const myNotifications = allNotifications.filter(
    (n) => n.to === currentUser.email
  );

  setNotifications(myNotifications);
}, []);
  if (!currentUser) {
    return <h2>No user logged in</h2>;
  }

  function handleLogout() {
    localStorage.removeItem("currentUser");
    navigate("/");
  }

  function handleSearch() {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const instructors = users.filter(u => u.role === "instructor");

    const profiles =
      JSON.parse(localStorage.getItem("instructorProfile")) || {};

    const filtered = instructors.filter(user => {
      const fullName =
        (user.firstName + " " + user.lastName).toLowerCase();

      const courses =
        profiles[user.email]?.courses?.join(" ").toLowerCase() || "";

      if (filter === "name") {
        return fullName.includes(search.toLowerCase());
      } else {
        return courses.includes(search.toLowerCase());
      }
    });

    setResults(filtered);
  }

  return (
    <div style={styles.page}>

      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>Dashboard</h2>

        {/* ROLE BUTTONS */}
        <div style={styles.menu}>

          {currentUser.role === "student" && (
            <>
              <button style={styles.btn} onClick={() => navigate("/account")}>My Portfolio</button>
              <button style={styles.btn} onClick={() => navigate("/projects")}>My Projects</button>
              
              <button style={styles.btn} onClick={() => navigate("/project-collaborators")}>Collaborators</button>
              <button style={styles.btn} onClick={() => navigate("/notifications")}>Notifications</button>
              <button style={styles.btn} onClick={() => navigate("/invitations")}>Invitations</button>
              <button style={styles.btn} onClick={() => navigate("/student-appeals")}>Appeals</button>
              <button style={styles.btn} onClick={() => navigate("/favorites")}>Favorites</button>
              <button style={styles.btn} onClick={() => navigate("/recommended")}>Recommended</button>
              <button style={styles.btn} onClick={() => navigate("/messages")}>Messages</button>
              <button style={styles.btn} onClick={() => navigate("/student-stats")}>My Stats</button>
              <button style={styles.btn} onClick={() => navigate("/student-internships")}>My Internships</button>
              
            </>
          )}

          {currentUser.role === "instructor" && (
            <>
              <button style={styles.btn} onClick={() => navigate("/instructor-account")}>My Profile</button>
              <button style={styles.btn} onClick={() => navigate("/notifications")}>Notifications</button>
              <button style={styles.btn} onClick={() => navigate("/invitations")}>Invitations</button>
              <button style={styles.btn} onClick={() => navigate("/instructor-projects")}>Manage Projects Feedback</button>
              <button style={styles.btn} onClick={() => navigate("/favorites")}>Favorites</button>  
              <button style={styles.btn} onClick={() => navigate("/recommended")}>Recommended</button>
              <button style={styles.btn} onClick={() => navigate("/messages")}>Messages</button>
              <button style={styles.btn} onClick={() => navigate("/instructor-courses")}>My Courses</button>  
              <button style={styles.secondaryBtn} onClick={() => navigate("/instructor-projects")}>
            Manage Projects Feedback
          </button>

            </>
          )}

          {currentUser.role === "employer" && (
            <>
              <button style={styles.btn} onClick={() => navigate("/employer-profile")}>Company Profile</button>
              <button style={styles.btn} onClick={() => navigate("/invitations")}>Invitations</button>
              <button style={styles.btn} onClick={() => navigate("/favorites")}>Favorites</button>
              <button style={styles.btn} onClick={() => navigate("/recommended")}>Recommended</button>
              <button style={styles.btn} onClick={() => navigate("/messages")}>Messages</button>
              <button style={styles.btn} onClick={() => navigate("/employer-stats")}>Company Stats</button>
              <button style={styles.btn} onClick={() => navigate("/employer-internships")}>Manage Internships</button>
              <button style={styles.btn} onClick={() => navigate("/employer-applications")}>Applications</button> 
            </>
          )}

          {currentUser?.role === "admin" && (
  <>
    <button style={styles.btn} onClick={() => navigate("/admin-employers")}> Employer Requests</button>
    <button style={styles.btn} onClick={() => navigate("/notifications")}>Notifications</button>
    <button style={styles.btn} onClick={() => {console.log("clicked"); navigate("/admin-panel");}}>Admin Panel</button>
    <button style={styles.btn} onClick={() => navigate("/employer-stats")}>Company Stats</button>
    <button style={styles.btn} onClick={() => navigate("/platform-stats")}>Platform Statistics</button>
    </>
)}

        </div>

        {/* SEPARATE SECTION (IMPORTANT FIX) */}
        <div style={styles.extra}>
          <button style={styles.secondaryBtn} onClick={() => navigate("/projects-explorer")}>
            Explore Projects
          </button>

          <button style={styles.secondaryBtn} onClick={() => navigate("/portfolio-explorer")}>Explore Portfolios
</button>
        </div>

        <button style={styles.logout} onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div style={styles.main}>

       <div style={styles.topBar}>
  <input
  style={styles.globalSearch}
  placeholder="Search students or instructors..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      navigate("/search-users", { state: { search } }); // 🔥 pass value
    }
  }}
/>
</div>
        {/* WELCOME */}
        <div style={styles.card}>
          <h2>Welcome, {currentUser.firstName || "User"} 👋</h2>
          <p>Role: {currentUser.role}</p>
        </div>
        

        <div style={styles.categoriesHeader}>
  <h3 style={{ margin: 0 }}>Categories</h3>

  <span
    style={styles.viewAllBtn}
    onClick={() => navigate("/projects-explorer")}
  >
    View All
  </span>
</div>

<div style={styles.categoriesGrid}>
  
  <div style={styles.categoryCard} onClick={() => navigate("/projects")}>
    <div style={styles.iconBox}>
      <FaProjectDiagram />
    </div>
    <p>Projects</p>
  </div>


  <div style={styles.categoryCard} onClick={() => navigate("/recommended")}>
    <div style={styles.iconBox}>
      <FaStar />
    </div>
    <p>Recommended</p>
  </div>

  <div style={styles.categoryCard} onClick={() => navigate("/student-stats")}>
    <div style={styles.iconBox}>
      <FaChartBar />
    </div>
    <p>Stats</p>
  </div>

</div>
       {/* 🔔 Notifications */}

       
<div style={{ marginTop: "20px" }}>

  {/* 🔥 HEADER (this is what I meant) */}
  <div style={styles.notifHeader}>
    <h3 style={{ margin: 0 }}>Notifications</h3>

     <button
    style={styles.viewAllBtn}
    onClick={() => navigate("/notifications")}
  >
    View All
  </button>
  </div>

  {/* 🔽 keep your existing logic BELOW */}
  {notifications.length === 0 ? (
    <p style={{ color: "#777" }}>No notifications</p>
  ) : (
    notifications.slice(0, 3).map((n) => (
      <div key={n.id} style={styles.notificationCard}>
        <p>{n.message}</p>
        <small>{n.date}</small>
      </div>
    ))
  )}

</div>
        {/* RESULTS */}
        <div style={styles.grid}>
          {results.map((instructor, i) => (
            <div
              key={i}
              style={styles.resultCard}
              onClick={() => {
                localStorage.setItem(
                  "selectedInstructor",
                  JSON.stringify(instructor)
                );
                navigate("/instructor-view");
              }}
            >
              <h3>{instructor.firstName} {instructor.lastName}</h3>
              <p>{instructor.email}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;

const styles = {
  page: {
    display: "flex",
    height: "100vh",
    fontFamily: "Segoe UI, sans-serif"
  },

  
  sidebar: {
  width: "240px",
  position: "fixed",
  left: 0,
  top: 0,
  bottom: 0, // 🔥 IMPORTANT
  background: "linear-gradient(180deg, #8b5cf6, #6a85f1)",
  borderRight: "1px solid #eee",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  overflowY: "scroll", // 🔥 force scrolling
},

  logo: {
    marginBottom: "20px"
  },

  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  extra: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  btn: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#ffffffcc"
  },

  secondaryBtn: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#ffffff88"
  },
  notifHeader: {
  display: "flex",
  background: "none",
  border: "none",
  color: "#7c3aed", 
  justifyContent: "space-between", // 🔥 pushes them to edges
  alignItems: "center",            // 🔥 aligns vertically
  marginBottom: "15px"
},
viewAllBtn: {
  background: "none",
  border: "none",
  color: "#7c3aed",     // 🔥 purple like your design
  fontSize: "14px",
  fontWeight: "500",
  cursor: "pointer",
  padding: 0
},

  logout: {
  marginTop: "auto",
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#ff6b6b",
  color: "white",
  cursor: "pointer"
},

  main: {
  marginLeft: "280px",
  width: "calc(100% - 280px)", // 🔥 ensures full width
  padding: "30px",
  background: "#f6f0f0",
  minHeight: "110vh"
},

  topBar: {
    display: "flex",
    gap: "10px",
    marginBottom: "25px"
  },

  search: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd"
  },

  select: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd"
  },

  searchBtn: {
    padding: "12px 18px",
    background: "#8b5cf6",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer"
  },

 card: {
  width: "900px",            // your fixed width
  marginLeft: "auto",        // pushes it to the right
  marginRight: "20px",       // 🔥 controls how far from right edge
  background: "white",
  padding: "25px",
  borderRadius: "15px",
  marginBottom: "20px",
  boxSizing: "border-box"
},
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "15px"
  },

  resultCard: {
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "0.2s"
  },
iconWrapper: {
  position: "relative",
  fontSize: "22px",
  cursor: "pointer",
  marginLeft: "10px"
},

badge: {
  position: "absolute",
  top: "-5px",
  right: "-8px",
  background: "red",
  color: "white",
  borderRadius: "50%",
  fontSize: "10px",
  padding: "2px 6px"
},
notificationCard: {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  background: "white",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "12px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
},

notificationIcon: {
  fontSize: "18px"
},

categoriesHeader: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "25px",
  marginBottom: "15px"
},

categoriesGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "20px"
},

categoryCard: {
  background: "#ffffff",
  borderRadius: "16px",
  padding: "22px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  cursor: "pointer",
  border: "1px solid #f0f0f0",
  transition: "all 0.25s ease",
  boxShadow: "0 4px 12px rgba(0,0,0,0.04)" // 🔥 depth
  
},

iconBox: {
  width: "50px",
  height: "50px",
  borderRadius: "14px",
  background: "linear-gradient(135deg, #8b5cf6, #6a85f1)", // 🔥 pop color
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "20px",
  color: "white",
  marginBottom: "12px"
},
globalSearch: {
  width: "100%",
  padding: "14px 18px",
  borderRadius: "12px",
  border: "1px solid #e5e7eb",
  outline: "none",
  fontSize: "14px",
  background: "#ffffff",
  boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
},
searchResults: {
  background: "white",
  borderRadius: "12px",
  marginTop: "10px",
  padding: "10px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.08)"
},

resultCard: {
  padding: "10px",
  borderBottom: "1px solid #eee",
  cursor: "pointer"
},
};