import { useNavigate } from "react-router-dom";

function InstructorView() {
  const navigate = useNavigate();

  const instructor = JSON.parse(localStorage.getItem("selectedInstructor"));

  const profiles = JSON.parse(localStorage.getItem("instructorProfile")) || {};

  const profile = profiles[instructor?.email] || {};

  // 🔥 GET COURSES FROM STORAGE (NEW LOGIC)
 const allCourses = JSON.parse(localStorage.getItem("courses")) || {};
 const instructorCourses =
  JSON.parse(localStorage.getItem("instructorCourses")) || {};

 const myCourseIds = instructorCourses[instructor?.email] || [];

 const myCourses = allCourses.filter(c => myCourseIds.includes(c.id));

  return (
    <div style={styles.container}>
      
      {/* LEFT SIDE */}
      <div style={styles.left}>
        
        {/* ✅ UPDATED AVATAR ONLY */}
        {profile.image ? (
          <img src={profile.image} alt="profile" style={styles.avatar} />
        ) : (
          <div style={styles.avatar}></div>
        )}

        <h2>{instructor?.firstName}</h2>
        <p style={{ color: "#aaa" }}>Instructor</p>
        <p>{instructor?.email}</p>

        <h3>Courses</h3>
        {myCourses.length > 0 ? (
  myCourses.map((c, i) => <p key={i}>• {c.name}</p>)
) : (
  <p>No courses</p>
)}
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>
        <h2>Profile</h2>

        <h4>Biography</h4>
        <p>{profile.bio || "No bio added"}</p>

        <h4>Research</h4>
        {profile.research?.length > 0 ? (
          profile.research.map((r, i) => <p key={i}>• {r}</p>)
        ) : (
          <p>No research added</p>
        )}

        <h4>Education</h4>
        {profile.education?.length > 0 ? (
          profile.education.map((e, i) => <p key={i}>• {e}</p>)
        ) : (
          <p>No education added</p>
        )}

        <button style={styles.button} onClick={() => navigate("/dashboard")}>
          Back
        </button>
      </div>

    </div>
  );
}

export default InstructorView;

const styles = {
  container: {
    display: "flex",
    height: "100vh"
  },
  left: {
    width: "30%",
    background: "#1e2a38",
    color: "white",
    padding: "30px"
  },
  right: {
    width: "70%",
    padding: "40px",
    background: "#f5f5f5"
  },
  avatar: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    background: "#ccc",
    marginBottom: "20px",
    objectFit: "cover" // keeps image nicely cropped
  },
  button: {
    marginTop: "20px",
    padding: "10px",
    background: "#a178df",
    color: "white",
    border: "none"
  }
};