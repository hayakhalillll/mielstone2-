import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function EmployerApplications() {
  const navigate = useNavigate();

  const currentEmployer = "employer1";

  // ===== INTERNSHIPS =====
  const [internships, setInternships] = useState([]);

  // ===== SELECTED =====
  const [selectedInternship, setSelectedInternship] = useState(null);

  // ===== APPLICATIONS =====
  const [applications, setApplications] = useState([]);

  // ✅ LOAD DATA
  useEffect(() => {
    const allInternships = JSON.parse(localStorage.getItem("internships")) || [];
    const allApplications = JSON.parse(localStorage.getItem("applications")) || [];

    // only this employer internships
    const myInternships = allInternships.filter(
      (i) => i.employerId === currentEmployer
    );

    setInternships(myInternships);
    setApplications(allApplications);
  }, []);

  // ===== FILTER APPLICATIONS =====
  const filteredApplications = selectedInternship
    ? applications.filter((a) => a.internshipId === selectedInternship.id)
    : [];

  // ===== UPDATE STATUS =====
  function updateStatus(appId, status) {
    let all = JSON.parse(localStorage.getItem("applications")) || [];

    all = all.map((a) =>
      a.id === appId ? { ...a, status } : a
    );

    localStorage.setItem("applications", JSON.stringify(all));
    setApplications(all);

    sendNotification(appId, status);
  }

  // ===== NOTIFICATION =====
  function sendNotification(appId, status) {
    const apps = JSON.parse(localStorage.getItem("applications")) || [];
    const app = apps.find((a) => a.id === appId);

    if (!app) return;

    const notifications = JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push({
      id: Date.now(),
      userId: app.studentId,
      text: `Your application was ${status}`,
      read: false
    });

    localStorage.setItem("notifications", JSON.stringify(notifications));
  }

  return (
    <div style={styles.container}>

      {/* LEFT */}
      <div style={styles.left}>
        <h2>My Internships</h2>

        {internships.length === 0 ? (
          <p style={styles.empty}>No internships created</p>
        ) : (
          internships.map((i) => (
            <div key={i.id} style={styles.card}>
              <h3>{i.title}</h3>
              <p>{i.company}</p>

              <button onClick={() => setSelectedInternship(i)}>
                View Applicants
              </button>
            </div>
          ))
        )}
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <div style={styles.box}>

          {selectedInternship ? (
            <>
              <h2>{selectedInternship.title}</h2>
              <p>Applicants</p>

              {filteredApplications.length === 0 ? (
                <p style={styles.empty}>No applications yet</p>
              ) : (
                filteredApplications.map((a) => (
                  <div key={a.id} style={styles.cardLight}>
                    <h3>{a.studentId}</h3>
                    <p>{a.coverLetter}</p>

                    <p>Status: {a.status || "Pending"}</p>

                    <div style={styles.actions}>
                      <button onClick={() => updateStatus(a.id, "nominated")}>
                        Nominate
                      </button>

                      <button onClick={() => updateStatus(a.id, "accepted")}>
                        Accept
                      </button>

                      <button onClick={() => updateStatus(a.id, "rejected")}>
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              )}
            </>
          ) : (
            <p>Select an internship to view applicants</p>
          )}

          <button onClick={() => navigate("/dashboard")} style={styles.back}>
            Back
          </button>

        </div>
      </div>

    </div>
  );
}

export default EmployerApplications;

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

  box: {
    background: "#f5f5f5",
    padding: "30px",
    borderRadius: "20px",
    width: "450px"
  },

  card: {
    background: "#2c3e50",
    padding: "15px",
    borderRadius: "10px",
    marginTop: "10px"
  },

  cardLight: {
    background: "#eee",
    padding: "12px",
    borderRadius: "10px",
    marginTop: "10px"
  },

  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px"
  },

  empty: {
    color: "#ccc"
  },

  back: {
    marginTop: "10px",
    border: "none",
    background: "none",
    color: "#6a85f1",
    cursor: "pointer"
  }
};