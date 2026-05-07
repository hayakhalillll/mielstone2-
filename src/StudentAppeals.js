import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function StudentAppeals() {

  const navigate = useNavigate();

  // ===== STATE =====
  const [projects, setProjects] = useState([]);
  const [appealText, setAppealText] = useState("");

  // ✅ LOAD FROM LOCAL STORAGE
  useEffect(() => {
    const savedProjects =
      JSON.parse(localStorage.getItem("projects")) || [];

    setProjects(savedProjects);
  }, []);

  // ===== SUBMIT APPEAL =====
  function submitAppeal(index) {

  if (!appealText.trim()) return;

  let updated = [...projects];

  updated[index] = {
    ...updated[index],
    appeal: appealText,
    appealStatus: "pending"
  };

  setProjects(updated);

  localStorage.setItem(
    "projects",
    JSON.stringify(updated)
  );

  // ===== SAVE APPEAL =====
  const allAppeals =
    JSON.parse(localStorage.getItem("appeals")) || [];

  const newAppeal = {
    id: Date.now(),
    projectId: updated[index].id,
    projectTitle: updated[index].title,
    studentEmail: updated[index].userEmail,
    message: appealText,
    status: "pending"
  };

  allAppeals.push(newAppeal);

  localStorage.setItem(
    "appeals",
    JSON.stringify(allAppeals)
  );

  // ===== ADMIN NOTIFICATION =====
  const notifications =
    JSON.parse(localStorage.getItem("notifications")) || [];

  notifications.push({
    id: Date.now(),
    to: "admin",
    message:
      `${updated[index].userEmail} sent an appeal for project "${updated[index].title}"`,
    read: false,
    date: new Date().toLocaleString()
  });

  localStorage.setItem(
    "notifications",
    JSON.stringify(notifications)
  );

  setAppealText("");
}

  return (
    <div style={styles.container}>

      {/* LEFT */}
      <div style={styles.left}>
        <h2>Flagged Projects</h2>

        {projects.length === 0 ? (
          <p style={styles.empty}>No flagged projects</p>
        ) : (
          projects.map((p, i) => (
            p.flagged && (
              <div key={i} style={styles.card}>

                <h3>{p.title}</h3>

                <p style={styles.flag}>🚫 Flagged</p>

                <p><b>Reason:</b> {p.reason}</p>

                {/* Appeal status */}
                {p.appeal && (
                  <p style={{ color: "orange" }}>
                    Appeal Sent: {p.appeal}
                  </p>
                )}

                {/* Send appeal */}
                {!p.appeal && (
                  <>
                    <input
                      style={styles.input}
                      placeholder="Explain your appeal..."
                      value={appealText}
                      onChange={(e) => setAppealText(e.target.value)}
                    />

                    <button
                      style={styles.button}
                      onClick={() => submitAppeal(i)}
                    >
                      Submit Appeal
                    </button>
                  </>
                )}

              </div>
            )
          ))
        )}
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <div style={styles.info}>
          <h2>Project Flagging</h2>
          <p>
            If your project was flagged, you can submit a short appeal explaining your case.
          </p>

          <button
            style={styles.back}
            onClick={() => navigate("/dashboard")}
          >
            Back
          </button>
        </div>
      </div>

    </div>
  );
}

export default StudentAppeals;
const styles = {
  container: {
    display: "flex",
    height: "100vh"
  },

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

  info: {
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
    marginBottom: "10px"
  },

  flag: {
    color: "red",
    fontWeight: "bold"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "8px",
    border: "none"
  },

  button: {
    marginTop: "10px",
    width: "100%",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#7b5cf0",
    color: "white",
    cursor: "pointer"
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
    marginTop: "20px"
  }
};