import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ProjectsExplorer() {
  const navigate = useNavigate();

  // ===== STATES =====
  const [projects, setProjects] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("");
  const [instructorFilter, setInstructorFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [sortBy, setSortBy] = useState("");

  // SUCCESS MESSAGE
  const [message, setMessage] = useState("");

  // ===== LOAD PROJECTS =====
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("projects")) || [];
    setProjects(stored);
    setFiltered(stored);
  }, []);

  // ===== FILTERS =====
  function applyFilters() {
    let result = [...projects];

    if (search) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (courseFilter) {
      result = result.filter((p) =>
        p.course.toLowerCase().includes(courseFilter.toLowerCase())
      );
    }

    if (instructorFilter) {
      result = result.filter((p) =>
        p.instructor?.toLowerCase().includes(
          instructorFilter.toLowerCase()
        )
      );
    }

    if (dateFilter) {
      result = result.filter((p) => p.date === dateFilter);
    }

    if (sortBy === "date") {
      result.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    if (sortBy === "rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    setFiltered(result);
  }

  // ===== ADD TO FAVORITES =====
  function addToFavorites(project) {
    const existing =
      JSON.parse(localStorage.getItem("favoriteProjects")) || [];

    const alreadyExists = existing.some(
      (p) => p.title === project.title
    );

    if (alreadyExists) {
      setMessage("Project already in favorites");

      setTimeout(() => {
        setMessage("");
      }, 2000);

      return;
    }

    const updated = [...existing, project];

    localStorage.setItem(
      "favoriteProjects",
      JSON.stringify(updated)
    );

    setMessage("✅ Added to favorites");

    setTimeout(() => {
      setMessage("");
    }, 2000);
  }

  return (
    <div style={styles.container}>

      {/* SIDEBAR */}
      <div style={styles.sidebar}>

        <h2 style={styles.title}>Search Projects</h2>

        <input
          style={styles.input}
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Filter by course"
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Filter by instructor"
          value={instructorFilter}
          onChange={(e) => setInstructorFilter(e.target.value)}
        />

        <input
          style={styles.input}
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
        />

        <select
          style={styles.input}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort by</option>
          <option value="date">Creation Date</option>
          <option value="rating">Rating</option>
        </select>

        <button style={styles.button} onClick={applyFilters}>
          Apply Filters
        </button>

        <button
          style={styles.link}
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>

      </div>

      {/* MAIN */}
      <div style={styles.main}>

        <h2 style={styles.titleDark}>Projects</h2>

        {/* SUCCESS MESSAGE */}
        {message && (
          <div style={styles.message}>
            {message}
          </div>
        )}

        {/* NO RESULTS */}
        {filtered.length === 0 ? (
          <p style={styles.empty}>No results found</p>
        ) : (

          <div style={styles.grid}>

            {filtered.map((p, i) => (

              <div key={i} style={styles.card}>

                <h3 style={styles.cardTitle}>
                  {p.title}
                </h3>

                <p>
                  <b>Course:</b> {p.course}
                </p>

                <p>
                  <b>Instructor:</b> {p.instructor}
                </p>

                <p>
                  <b>Date:</b> {p.date}
                </p>

                <p>
                  <b>Rating:</b> ⭐ {p.rating || 0}
                </p>

                <button
                  style={styles.favoriteBtn}
                  onClick={() => addToFavorites(p)}
                >
                  ❤️ Add to Favorites
                </button>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default ProjectsExplorer;

// ===== STYLES =====
const styles = {

  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Segoe UI, Inter, sans-serif"
  },

  sidebar: {
    width: "320px",
    background: "#1e2a38",
    color: "white",
    padding: "30px",
    display: "flex",
    flexDirection: "column"
  },

  main: {
    flex: 1,
    padding: "40px",
    background: "#f4f6f9",
    overflowY: "auto"
  },

  title: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "20px"
  },

  titleDark: {
    fontSize: "24px",
    fontWeight: "600",
    marginBottom: "20px"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "none",
    fontSize: "14px",
    outline: "none"
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#a178df",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "500",
    cursor: "pointer",
    marginTop: "10px"
  },

  link: {
    marginTop: "15px",
    background: "none",
    border: "none",
    color: "#9bb3ff",
    fontSize: "14px",
    cursor: "pointer"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
  },

  cardTitle: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "12px"
  },

  favoriteBtn: {
    marginTop: "15px",
    width: "100%",
    padding: "12px",
    background: "#ff4d8d",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px"
  },

  message: {
    background: "#d4edda",
    color: "#155724",
    padding: "14px",
    borderRadius: "10px",
    marginBottom: "20px",
    fontWeight: "600"
  },

  empty: {
    color: "#777",
    fontSize: "15px"
  }

};