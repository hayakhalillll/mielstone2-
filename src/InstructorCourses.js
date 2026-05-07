import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function InstructorCourses() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [myCourses, setMyCourses] = useState([]);

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // ✅ LOAD DATA
  useEffect(() => {
    if (!currentUser) {
      navigate("/");
      return;
    }

    // dummy courses
    let storedCourses = JSON.parse(localStorage.getItem("courses"));

    if (!storedCourses )  {
      storedCourses = [
        { id: 1, name: "Bachelor Project" },
        { id: 2, name: "Software Engineering" },
        { id: 3, name: "AI Fundamentals" },
        { id: 4, name: "Database Systems" },
        { id: 5, name: "Web Development" },
        { id: 6, name: "Mobile App Development" },
        { id: 7, name: "Cloud Computing" },
        { id: 8, name: "Cybersecurity" },
        { id: 9, name: "Data Science" },
        { id: 10, name: "Machine Learning" },
        
      ];

      localStorage.setItem("courses", JSON.stringify(storedCourses));
    }

    setCourses(storedCourses);

    // instructor courses
    const data = JSON.parse(localStorage.getItem("instructorCourses")) || {};

    const mine = data[currentUser.email] || [1]; // auto include Bachelor Project
    setMyCourses(mine);

  }, [navigate]);

  // ✅ LINK COURSE
  function linkCourse(courseId) {
    if (myCourses.includes(courseId)) return;

    const updated = [...myCourses, courseId];
    save(updated);
  }

  // ✅ UNLINK COURSE
  function unlinkCourse(courseId) {
    if (courseId === 1) return; // cannot remove Bachelor Project

    const updated = myCourses.filter(id => id !== courseId);
    save(updated);
  }

  // ✅ SAVE
  function save(updated) {
    let data = JSON.parse(localStorage.getItem("instructorCourses")) || {};

    data[currentUser.email] = updated;

    localStorage.setItem("instructorCourses", JSON.stringify(data));

    setMyCourses(updated);
  }

  return (
    <div style={styles.container}>

      {/* LEFT */}
      <div style={styles.left}>
        <h2>All Courses</h2>

        {courses.map(c => (
          <div key={c.id} style={styles.card}>
            <h3>{c.name}</h3>

            {myCourses.includes(c.id) ? (
              <button
                style={styles.cancel}
                onClick={() => unlinkCourse(c.id)}
              >
                Unlink
              </button>
            ) : (
              <button
                style={styles.button}
                onClick={() => linkCourse(c.id)}
              >
                Link
              </button>
            )}
          </div>
        ))}
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <div style={styles.box}>
          <h2>My Courses</h2>

          {myCourses.length === 0 ? (
            <p>No courses linked</p>
          ) : (
            myCourses.map(id => {
              const course = courses.find(c => c.id === id);
              return <p key={id}>• {course?.name}</p>;
            })
          )}

          <button style={styles.link} onClick={() => navigate("/dashboard")}>
            Back
          </button>
        </div>
      </div>

    </div>
  );
}

export default InstructorCourses;

const styles = {
  container: { display: "flex", height: "100vh" },

  left: {
    width: "40%",
    background: "#1e2a38",
    color: "white",
    padding: "30px",
    overflowY: "auto"
  },

  right: {
    width: "60%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #e0e0e0 50%, #6a85f1 50%)"
  },

  box: {
    background: "#f5f5f5",
    padding: "30px",
    borderRadius: "20px",
    width: "400px"
  },

  card: {
    background: "#2c3e50",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "10px"
  },

  button: {
    marginTop: "10px",
    padding: "8px",
    background: "#a178df",
    color: "white",
    border: "none",
    borderRadius: "6px"
  },

  cancel: {
    marginTop: "10px",
    padding: "8px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "6px"
  },

  link: {
    marginTop: "10px",
    background: "none",
    border: "none",
    color: "#6a85f1",
    cursor: "pointer"
  }
};