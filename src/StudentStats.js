import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function StudentStats() {

  const navigate = useNavigate();

  const [totalProjects, setTotalProjects] = useState(0);
  const [languages, setLanguages] = useState([]);
  const [topCollaborators, setTopCollaborators] = useState([]);

  // ✅ LOAD + CALCULATE FROM LOCAL STORAGE
  useEffect(() => {
    const projects = JSON.parse(localStorage.getItem("projects")) || [];

    // ===== TOTAL PROJECTS =====
    setTotalProjects(projects.length);

    // ===== LANGUAGES CALCULATION =====
    let langCount = {};

    projects.forEach(p => {
      if (!p.languages) return;

      p.languages.split(",").forEach(lang => {
        const clean = lang.trim().toLowerCase();
        if (!clean) return;

        langCount[clean] = (langCount[clean] || 0) + 1;
      });
    });

    const totalLangs = Object.values(langCount).reduce((a, b) => a + b, 0);

    const langArray = Object.keys(langCount).map(l => ({
      name: l,
      percent: totalLangs
        ? Math.round((langCount[l] / totalLangs) * 100)
        : 0
    }));

    setLanguages(langArray);

    // ===== COLLABORATORS CALCULATION =====
    let collabCount = {};

    projects.forEach(p => {
      if (!p.tasks) return;

      p.tasks.forEach(t => {
        if (!t.assignee) return;

        collabCount[t.assignee] =
          (collabCount[t.assignee] || 0) + 1;
      });
    });

    const collabArray = Object.keys(collabCount).map(name => ({
      name,
      projects: collabCount[name]
    }));

    setTopCollaborators(collabArray);

  }, []);

  
  return (
    <div style={styles.container}>

      {/* LEFT */}
      <div style={styles.left}>
        <h2>My Statistics</h2>

        {/* TOTAL PROJECTS */}
        <div style={styles.card}>
          <h3>Total Projects</h3>
          <p style={styles.big}>{totalProjects}</p>
        </div>

        {/* LANGUAGES */}
        <div style={styles.card}>
          <h3>Languages Used (%)</h3>

          {languages.length === 0 ? (
            <p style={styles.empty}>No data yet</p>
          ) : (
            languages.map((l, i) => (
              <div key={i} style={styles.item}>
                <span>{l.name}</span>
                <span>{l.percent}%</span>
              </div>
            ))
          )}
        </div>

        {/* COLLABORATORS */}
        <div style={styles.card}>
          <h3>Top Collaborators</h3>

          {topCollaborators.length === 0 ? (
            <p style={styles.empty}>No collaborators yet</p>
          ) : (
            topCollaborators.map((c, i) => (
              <div key={i} style={styles.item}>
                <span>{c.name}</span>
                <span>{c.projects} projects</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <div style={styles.box}>
          <h2>Performance Overview</h2>
          <p>
            Analyze your projects, skills, and collaborations.
          </p>

          <button onClick={() => navigate("/dashboard")} style={styles.back}>
            Back
          </button>
        </div>
      </div>

    </div>
  );
}

export default StudentStats;

const styles = {
  container: { display: "flex", height: "100vh" },

  left: {
    width: "40%",
    background: "#1e2a38",
    color: "white",
    padding: "30px"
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
    width: "400px",
    textAlign: "center"
  },

  card: {
    background: "#2c3e50",
    padding: "15px",
    borderRadius: "10px",
    marginTop: "15px"
  },

  big: {
    fontSize: "30px",
    fontWeight: "bold"
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "5px"
  },

  empty: { color: "#ccc" },

  back: {
    marginTop: "10px",
    border: "none",
    background: "none",
    color: "#6a85f1",
    cursor: "pointer"
  }
};