import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function PortfolioExplorer() {
  const navigate = useNavigate();

  
  const [portfolios, setPortfolios] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");
  const [major, setMajor] = useState("");
  const [skills, setSkills] = useState("");
  const [sort, setSort] = useState("");
  const [results, setResults] = useState([]);
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("portfolios")) || [];
    setPortfolios(data);
    setFiltered(data);
  }, []);




  function applyFilters() {
    let result = [...portfolios];

    // 🔍 SEARCH (name/email)
    if (search) {
      result = result.filter(p =>
        (p.name + p.email).toLowerCase().includes(search.toLowerCase())
      );
    }

    // 🎓 FILTER major
    if (major) {
      result = result.filter(p =>
        p.major?.toLowerCase().includes(major.toLowerCase())
      );
    }

    // 🧠 FILTER skills
    if (skills) {
      result = result.filter(p =>
        p.skills?.join(" ").toLowerCase().includes(skills.toLowerCase())
      );
    }

    // 🔽 SORT (number of projects)
    if (sort === "projects") {
      result.sort((a, b) => (b.projects?.length || 0) - (a.projects?.length || 0));
    }

    setFiltered(result);
  }
   

  function handleSearch() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const profiles =
    JSON.parse(localStorage.getItem("studentProfile")) || {};

  let filteredUsers = users.filter(
    (u) => u.role === "student"
  );

  // 🔍 Search by name/email
  if (search.trim() !== "") {
    filteredUsers = filteredUsers.filter((u) =>
      (
        (u.firstName + " " + u.lastName).toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
      )
    );
  }

  // 🎓 Filter by major
  if (major.trim() !== "") {
    filteredUsers = filteredUsers.filter((u) =>
      (profiles[u.email]?.major || "")
        .toLowerCase()
        .includes(major.toLowerCase())
    );
  }

  // 🧠 Filter by skills
  if (skills.trim() !== "") {
    filteredUsers = filteredUsers.filter((u) => {
      const userSkills = profiles[u.email]?.skills || [];

      return userSkills
        .join(" ")
        .toLowerCase()
        .includes(skills.toLowerCase());
    });
  }

  // 🗂️ Build final results
  let finalResults = filteredUsers.map((u) => ({
    ...u,
    profile: profiles[u.email] || {},
  }));

  // 🔽 Sort by number of projects
  if (sort === "projects") {
    finalResults.sort((a, b) => {
      const aCount = a.profile?.projects?.length || 0;
      const bCount = b.profile?.projects?.length || 0;

      return bCount - aCount;
    });
  }

  setResults(finalResults);
}
  return (
  <div style={styles.container}>

    {/* LEFT PANEL */}
    <div style={styles.sidebar}>
      <h2>Search Portfolios</h2>

      <input
        style={styles.input}
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        style={styles.input}
        placeholder="Filter by major"
        value={major}
        onChange={(e) => setMajor(e.target.value)}
      />

      <input
        style={styles.input}
        placeholder="Filter by skills"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
      />

      <select
        style={styles.input}
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort by</option>
        <option value="projects">Number of Projects</option>
      </select>

      <button style={styles.button} onClick={handleSearch}>
  Apply
</button>

      <button style={styles.link} onClick={() => navigate("/dashboard")}>
        Back
      </button>
    </div>

    {/* RIGHT RESULTS */}
    <div style={styles.main}>
      <h2>Portfolios</h2>

      {results.length === 0 ? (
        <p>No results found</p>
      ) : (
        results.map((u, i) => (
          <div key={i} style={styles.card}>
            <h3>{u.firstName} {u.lastName}</h3>
            <p>{u.email}</p>

            <p>{u.profile?.major || "No major"}</p>

            <button
              onClick={() => {
                localStorage.setItem("selectedPortfolio", JSON.stringify(u));
                navigate("/portfolio-view");
              }}
            >
              View Portfolio
            </button>
          </div>
        ))
      )}
    </div>

  </div>
)};

export default PortfolioExplorer;

const styles = {
  container: { display: "flex", height: "100vh", fontFamily: "Segoe UI" },

  sidebar: {
    width: "300px",
    background: "#1e2a38",
    color: "white",
    padding: "25px"
  },

  main: {
    flex: 1,
    padding: "30px",
    background: "#f4f6f9"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "none"
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#a178df",
    color: "white",
    border: "none",
    borderRadius: "10px"
  },

  link: {
    marginTop: "10px",
    background: "none",
    border: "none",
    color: "#9bb3ff",
    cursor: "pointer"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "15px"
  },

  card: {
    background: "white",
    padding: "15px",
    borderRadius: "12px"
  },

  viewBtn: {
    marginTop: "10px",
    padding: "8px",
    background: "#7b5cf0",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }
};