import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Favorites() {

  const navigate = useNavigate();

  // ===== STATE =====
  const [favoriteProjects, setFavoriteProjects] = useState([]);
  const [favoritePortfolios, setFavoritePortfolios] = useState([]);

  // ✅ LOAD FROM LOCAL STORAGE
  useEffect(() => {
    const savedProjects =
      JSON.parse(localStorage.getItem("favoriteProjects")) || [];

    const savedPortfolios =
      JSON.parse(localStorage.getItem("favoritePortfolios")) || [];

    setFavoriteProjects(savedProjects);
    setFavoritePortfolios(savedPortfolios);
  }, []);

  // ===== REMOVE =====
  function removeProject(index) {
    const updated = favoriteProjects.filter((_, i) => i !== index);
    setFavoriteProjects(updated);
    localStorage.setItem("favoriteProjects", JSON.stringify(updated)); // ✅ SAVE
  }

  function removePortfolio(index) {
    const updated = favoritePortfolios.filter((_, i) => i !== index);
    setFavoritePortfolios(updated);
    localStorage.setItem("favoritePortfolios", JSON.stringify(updated)); // ✅ SAVE
  }

  return (
    <div style={styles.container}>

      {/* LEFT SIDE */}
      <div style={styles.left}>

        {/* PROJECTS */}
        <div style={styles.section}>
          <h2>Favorite Projects</h2>

          {favoriteProjects.length === 0 ? (
            <p style={styles.empty}>No favorite projects</p>
          ) : (
            favoriteProjects.map((p, i) => (
              <div key={i} style={styles.card}>
                <h3>{p.title}</h3>

                <button
                  style={styles.remove}
                  onClick={() => removeProject(i)}
                >
                  Remove ❌
                </button>
              </div>
            ))
          )}
        </div>

        {/* PORTFOLIOS */}
        <div style={styles.section}>
          <h2>Favorite Portfolios</h2>

          {favoritePortfolios.length === 0 ? (
            <p style={styles.empty}>No favorite portfolios</p>
          ) : (
            favoritePortfolios.map((p, i) => (
              <div key={i} style={styles.card}>
                <h3>{p.name}</h3>

                <button
                  style={styles.remove}
                  onClick={() => removePortfolio(i)}
                >
                  Remove ❌
                </button>
              </div>
            ))
          )}
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>
        <div style={styles.info}>
          <h2>Favorites</h2>
          <p>
            Save projects and portfolios you like and access them anytime.
          </p>

          <button onClick={() => navigate("/dashboard")} style={styles.back}>
            Back
          </button>
        </div>
      </div>

    </div>
  );
}

export default Favorites;

const styles = {
  container: {
    display: "flex",
    height: "100vh"
  },

  left: {
    width: "50%",
    background: "#1e2a38",
    padding: "30px",
    overflowY: "auto",
    color: "white"
  },

  right: {
    width: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #e0e0e0 50%, #6a85f1 50%)"
  },

  section: {
    marginBottom: "30px"
  },

  card: {
    background: "#2c3e50",
    padding: "15px",
    borderRadius: "10px",
    marginTop: "10px"
  },

  remove: {
    marginTop: "10px",
    background: "#ff4d4d",
    border: "none",
    padding: "8px",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer"
  },

  info: {
    background: "#f5f5f5",
    padding: "30px",
    borderRadius: "20px",
    width: "400px",
    textAlign: "center"
  },

  back: {
    marginTop: "10px",
    border: "none",
    background: "none",
    color: "#6a85f1",
    cursor: "pointer"
  },

  empty: {
    color: "#ccc",
    marginTop: "10px"
  }
};