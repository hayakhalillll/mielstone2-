import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function RecommendedProjects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("projects")) || [];
    setProjects(data);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.left}>
        <h2>Recommended Projects</h2>

        {projects.length === 0 ? (
          <p style={styles.empty}>No recommendations yet</p>
        ) : (
          projects.map((p, i) => (
            <div key={i} style={styles.card}>
              <h3>{p.title}</h3>
              <p>{p.description || "No description"}</p>
            </div>
          ))
        )}
      </div>

      <div style={styles.right}>
        <div style={styles.box}>
          <h2>Explore Projects</h2>
          <button onClick={() => navigate("/dashboard")} style={styles.btn}>
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecommendedProjects;

const styles = {
  container: { display: "flex", height: "100vh" },
  left: { width: "40%", background: "#1e2a38", color: "white", padding: "30px", overflowY: "auto" },
  right: { width: "60%", display: "flex", justifyContent: "center", alignItems: "center", background: "linear-gradient(135deg, #e0e0e0 50%, #6a85f1 50%)" },
  box: { background: "#f5f5f5", padding: "30px", borderRadius: "20px", width: "400px", textAlign: "center" },
  card: { background: "#2c3e50", padding: "15px", borderRadius: "10px", marginTop: "10px" },
  btn: { marginTop: "10px", border: "none", background: "none", color: "#6a85f1", cursor: "pointer" },
  empty: { color: "#ccc" }
};