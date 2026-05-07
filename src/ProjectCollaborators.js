import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function ProjectCollaborators() {
  const navigate = useNavigate();

  // ===== STATE =====
  const [collaborators, setCollaborators] = useState([]);

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // ✅ LOAD ACCEPTED INVITATIONS
  useEffect(() => {
    const invites = JSON.parse(localStorage.getItem("invitations")) || [];

    const accepted = invites.filter(
      (inv) =>
        inv.status === "accepted" &&
        inv.from === currentUser.email // invitations sent by me (my project)
    );

    setCollaborators(accepted);
  }, []);

  // ===== REMOVE =====
  function removeCollaborator(id) {
    let invites = JSON.parse(localStorage.getItem("invitations")) || [];

    const updated = invites.filter((inv) => inv.id !== id);

    localStorage.setItem("invitations", JSON.stringify(updated));

    const accepted = updated.filter(
      (inv) =>
        inv.status === "accepted" &&
        inv.from === currentUser.email
    );

    setCollaborators(accepted);
  }

  return (
    <div style={styles.container}>

      {/* LEFT */}
      <div style={styles.left}>
        <h2>Project Collaborators</h2>

        {collaborators.length === 0 ? (
          <p>No collaborators</p>
        ) : (
          collaborators.map((c) => (
            <div key={c.id} style={styles.card}>
              <h3>{c.name}</h3>
              <p>{c.to}</p>

              <button
                style={styles.cancel}
                onClick={() => removeCollaborator(c.id)}
              >
                Remove
              </button>
            </div>
          ))
        )}

      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <div style={styles.formCard}>
          <h2>Manage Collaborators</h2>

          <p>Only project creator can remove collaborators</p>

          <button style={styles.link} onClick={() => navigate("/dashboard")}>
            Back
          </button>
        </div>
      </div>

    </div>
  );
}

export default ProjectCollaborators;

const styles = {
  container: {
    display: "flex",
    height: "100vh"
  },
  left: {
    width: "30%",
    background: "#1e2a38",
    color: "white",
    padding: "30px"
  },
  right: {
    width: "70%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #e0e0e0 50%, #6a85f1 50%)"
  },
  formCard: {
    background: "#f5f5f5",
    padding: "30px",
    borderRadius: "20px",
    width: "400px",
    textAlign: "center"
  },
  card: {
    background: "#2c3e50",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "10px"
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    background: "#a178df",
    color: "white",
    border: "none",
    borderRadius: "10px"
  },
  cancel: {
    marginTop: "10px",
    padding: "10px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "10px"
  },
  link: {
    marginTop: "10px",
    background: "none",
    border: "none",
    color: "#6a85f1",
    cursor: "pointer"
  }
};