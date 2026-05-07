import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function PortfolioView() {
const navigate = useNavigate();
const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const portfolio = JSON.parse(localStorage.getItem("selectedPortfolio"));

const [projects, setProjects] = useState([]);

useEffect(() => {
  const allProjects = JSON.parse(localStorage.getItem("projects")) || [];

  // ✅ determine whose portfolio we are viewing
  const ownerEmail = portfolio?.email || currentUser?.email;

  const myProjects = allProjects.filter(
    (p) => p.userEmail === ownerEmail
  );

  setProjects(myProjects);
}, [portfolio, currentUser]);

// ✅ AFTER hooks (important fix)
if (!portfolio && !currentUser) {
  return <h2>No portfolio selected</h2>;
}

  return (
    <div style={styles.page}>
     <h2>
  {(portfolio.firstName || "User") + "'s Portfolio"}
</h2>
      <p><b>Email:</b> {portfolio.email}</p>
      <p><b>Major:</b> {portfolio.major}</p>
      <p>{Array.isArray(portfolio.skills)
    ? portfolio.skills.join(", ")
    : portfolio.skills || "No skills"}</p>

      <h3>Projects</h3>

      {projects.length === 0 ? (
  <p>No projects yet</p>
) : (
  projects.map((proj, i) => (
    <div key={i} style={styles.projectCard}>
      <h4>{proj.title}</h4>
      <p>{proj.description}</p>

      <button
        onClick={() => {
          localStorage.setItem(
            "selectedProject",
            JSON.stringify(proj)
          );
          navigate("/project-view");
        }}
      >
        View Project
      </button>
    </div>
  ))
)}
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}

export default PortfolioView;

const styles = {
  page: { padding: "30px", fontFamily: "Segoe UI" },
  projectCard: {
    background: "#fff",
    padding: "15px",
    margin: "10px 0",
    borderRadius: "10px"
  }
};