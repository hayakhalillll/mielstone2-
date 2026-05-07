import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Invitations() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const [invitations, setInvitations] = useState([]);

  // ✅ LOAD ONLY MY INVITATIONS
  useEffect(() => {
    const allInvites = JSON.parse(localStorage.getItem("invitations")) || [];

    const myInvites = allInvites.filter(
      (i) => i.to === currentUser.email
    );

    setInvitations(myInvites);
  }, []);

  // ✅ UPDATE STATUS
  function updateStatus(id, newStatus) {
    const allInvites = JSON.parse(localStorage.getItem("invitations")) || [];

    const updated = allInvites.map((inv) => {
      if (inv.id === id) {
        return { ...inv, status: newStatus };
      }
      return inv;
    });

    localStorage.setItem("invitations", JSON.stringify(updated));

    // update UI
    const myInvites = updated.filter(
      (i) => i.to === currentUser.email
    );
    setInvitations(myInvites);
  }

  function handleAccept(invite) {
  let invitations = JSON.parse(localStorage.getItem("invitations")) || [];
  let projects = JSON.parse(localStorage.getItem("projects")) || [];

  // mark as accepted
  invitations = invitations.map((i) =>
    i.email === invite.email && i.projectIndex === invite.projectIndex
      ? { ...i, status: "accepted" }
      : i
  );

  // 🔥 ADD TO PROJECT
  const index = invite.projectIndex;

  if (!projects[index].collaborators) {
    projects[index].collaborators = [];
  }

  projects[index].collaborators.push({
    name: invite.firstName + " " + invite.lastName,
    email: invite.email
  });

  localStorage.setItem("projects", JSON.stringify(projects));
  localStorage.setItem("invitations", JSON.stringify(invitations));
}
  return (
    <div style={styles.container}>
      
      {/* LEFT */}
      <div style={styles.left}>
        <h2>My Invitations</h2>

        {invitations.length === 0 ? (
          <p>No invitations</p>
        ) : (
          invitations.map((inv) => (
            <div key={inv.id} style={styles.card}>
              <h3>{inv.name}</h3>
              <p>From: {inv.from}</p>

              <p>
                Status:{" "}
                {inv.status === "accepted"
                  ? "Accepted ✅"
                  : inv.status === "rejected"
                  ? "Rejected ❌"
                  : "Pending ⏳"}
              </p>

              {inv.status === "pending" && (
                <>
                  <button
                    style={styles.button}
                    onClick={() => updateStatus(inv.id, "accepted")}
                  >
                    Accept
                  </button>

                  <button
                    style={styles.cancel}
                    onClick={() => updateStatus(inv.id, "rejected")}
                  >
                    Reject
                  </button>
                </>
              )}
            </div>
          ))
        )}
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <div style={styles.formCard}>
          <h2>Invitations</h2>

          <button
            style={styles.link}
            onClick={() => navigate("/dashboard")}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default Invitations;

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