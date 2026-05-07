import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function EmployerInternships() {

  const navigate = useNavigate();

  // ===== FORM =====
  const [form, setForm] = useState({
    title: "",
    details: "",
    skills: "",
    duration: "",
    deadline: "",
    languages: ""
  });

  const [editIndex, setEditIndex] = useState(null);

  // ===== DATA =====
  const [internships, setInternships] = useState([]);
  const [applications, setApplications] = useState([]);
  const [favoritePortfolios, setFavoritePortfolios] = useState([]);
  const [suggested, setSuggested] = useState([]);

  // ✅ LOAD FROM LOCAL STORAGE
  useEffect(() => {
    const savedInternships =
      JSON.parse(localStorage.getItem("internships")) || [];

    const savedApplications =
      JSON.parse(localStorage.getItem("applications")) || [];

    const savedFavorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setInternships(savedInternships);
    setApplications(savedApplications);
    setFavoritePortfolios(savedFavorites);
  }, []);

  // ===== CREATE / UPDATE =====
  function saveInternship() {
    if (!form.title) return;

    let updated = [...internships];

    if (editIndex !== null) {
      updated[editIndex] = { ...updated[editIndex], ...form };
    } else {
      updated.push({
        id: Date.now(), // ✅ IMPORTANT
        ...form,
        status: "hiring",
        archived: false
      });
    }

    setInternships(updated);
    localStorage.setItem("internships", JSON.stringify(updated)); // ✅ SAVE

    setForm({
      title: "",
      details: "",
      skills: "",
      duration: "",
      deadline: "",
      languages: ""
    });

    setEditIndex(null);
  }

  function editInternship(i) {
    setForm(internships[i]);
    setEditIndex(i);
  }

  function deleteInternship(i) {
    const updated = internships.filter((_, index) => index !== i);
    setInternships(updated);
    localStorage.setItem("internships", JSON.stringify(updated)); // ✅ SAVE
  }

  // ===== REQ 77 =====
  function toggleStatus(i) {
    let updated = [...internships];

    updated[i].status =
      updated[i].status === "hiring" ? "filled" : "hiring";

    setInternships(updated);
    localStorage.setItem("internships", JSON.stringify(updated)); // ✅ SAVE
  }

  // ===== REQ 78 =====
  function toggleArchive(i) {
    let updated = [...internships];

    const today = new Date();
    const deadline = new Date(updated[i].deadline);

    if (today < deadline) {
      alert("Cannot archive before deadline");
      return;
    }

    updated[i].archived = !updated[i].archived;

    setInternships(updated);
    localStorage.setItem("internships", JSON.stringify(updated)); // ✅ SAVE
  }

  // ===== REQ 75 =====
  function sortApplications() {
    let sorted = [...applications].sort(
      (a, b) => (b.contributions || 0) - (a.contributions || 0)
    );

    setApplications(sorted);
    localStorage.setItem("applications", JSON.stringify(sorted)); // ✅ SAVE
  }

  // ===== REQ 76 =====
  function generateSuggestions() {
    const matched = applications.filter(app =>
      favoritePortfolios.some(fav =>
        fav.skills?.includes(app.skill) ||
        fav.name === app.name
      )
    );

    setSuggested(matched);
  }

  return (
    <div style={styles.container}>

      {/* LEFT SIDE */}
      <div style={styles.left}>
        <h2>Manage Internships</h2>

        {/* FORM */}
        <div style={styles.card}>
          <input style={styles.input} placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <input style={styles.input} placeholder="Details"
            value={form.details}
            onChange={(e) => setForm({ ...form, details: e.target.value })}
          />

          <input style={styles.input} placeholder="Skills"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
          />

          <input style={styles.input} placeholder="Duration"
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
          />

          <input style={styles.input} placeholder="Deadline"
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
          />

          <input style={styles.input} placeholder="Languages"
            value={form.languages}
            onChange={(e) => setForm({ ...form, languages: e.target.value })}
          />

          <button style={styles.button} onClick={saveInternship}>
            {editIndex !== null ? "Update" : "Add Internship"}
          </button>
        </div>

        {/* LIST */}
        {internships.length === 0 ? (
          <p style={styles.empty}>No internships</p>
        ) : (
          internships.map((i, index) => (
            <div key={i.id} style={styles.card}>
              <h3>{i.title}</h3>
              <p>{i.details}</p>

              <p>Status: {i.status}</p>
              <p>{i.archived ? "Archived" : "Active"}</p>

              <button onClick={() => editInternship(index)}>Edit</button>
              <button onClick={() => deleteInternship(index)}>Delete</button>

              <button onClick={() => toggleStatus(index)}>
                Toggle Hiring
              </button>

              <button onClick={() => toggleArchive(index)}>
                Archive / Unarchive
              </button>
            </div>
          ))
        )}
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>
        <div style={styles.box}>

          {/* APPLICATIONS */}
          <h3>Applications</h3>
          <button onClick={sortApplications}>
            Sort by Top Contributors
          </button>

          {applications.map((a, i) => (
            <div key={i} style={styles.item}>
              <span>{a.name}</span>
              <span>{a.contributions}</span>
            </div>
          ))}

          {/* ===== REQ 76 ===== */}
          <button onClick={generateSuggestions}>
            Generate Suggestions
          </button>

          <h3 style={{ marginTop: "20px" }}>
            Suggested Applications
          </h3>

          {suggested.length === 0 ? (
            <p style={styles.empty}>No suggestions</p>
          ) : (
            suggested.map((s, i) => (
              <div key={i} style={styles.item}>
                <span>{s.name}</span>
                <span>{s.skill}</span>
              </div>
            ))
          )}

          <button onClick={() => navigate("/dashboard")} style={styles.back}>
            Back
          </button>

        </div>
      </div>

    </div>
  );
}

export default EmployerInternships;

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
    borderRadius: "10px",
    marginTop: "10px"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "8px",
    borderRadius: "8px"
  },

  button: {
    width: "100%",
    padding: "10px",
    background: "#7b5cf0",
    color: "white",
    border: "none",
    borderRadius: "8px"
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
    color: "#6a85f1"
  }
};