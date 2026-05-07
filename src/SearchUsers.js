import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

function SearchUsers() {
  const navigate = useNavigate();
  

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [results, setResults] = useState([]);

  // ✅ LOAD DATA
  useEffect(() => {
    const savedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const savedInvites =
      JSON.parse(localStorage.getItem("invitations")) || [];

    setUsers(savedUsers);
    setInvitations(savedInvites);
  }, []);

  // ✅ SEARCH
  function handleSearch() {
    const allUsers = JSON.parse(localStorage.getItem("users")) || [];

    const searchText = (search || "").toLowerCase();

    const filtered = allUsers.filter((user) => {
      if (user.role !== "student" && user.role !== "instructor") return false;

      return (
        (user.firstName || "").toLowerCase().includes(searchText) ||
        (user.lastName || "").toLowerCase().includes(searchText) ||
        (user.email || "").toLowerCase().includes(searchText)
      );
    });

    setResults(filtered);
  }

  // ✅ SEND INVITE
  function handleInvite(user) {
    let allInvites = JSON.parse(localStorage.getItem("invitations")) || [];

    // prevent duplicate
    const exists = allInvites.some(
      (i) => i.to === user.email && i.from === currentUser.email
    );
    if (exists) return;

    const newInvite = {
      id: Date.now(),
      from: currentUser.email,
      to: user.email,
      name: user.firstName + " " + user.lastName,
      status: "pending"
    };

    const updated = [...allInvites, newInvite];

    localStorage.setItem("invitations", JSON.stringify(updated));
    setInvitations(updated);

    // ✅ NOTIFICATION
    let notifications =
      JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push({
      id: Date.now(),
      to: user.email,
      message: `You have been invited to a project by ${currentUser?.firstName || "Someone"}`,
      read: false,
      date: new Date().toLocaleString()
    });

    localStorage.setItem("notifications", JSON.stringify(notifications));
  }

  // ✅ CANCEL INVITE
  function handleUninvite(email) {
    let allInvites = JSON.parse(localStorage.getItem("invitations")) || [];

    const updated = allInvites.filter(
      (i) => !(i.to === email && i.from === currentUser.email)
    );

    localStorage.setItem("invitations", JSON.stringify(updated));
    setInvitations(updated);
  }

  return (
    <div style={styles.container}>

      {/* LEFT SIDE */}
      <div style={styles.left}>
        <h2>Search Results</h2>

        {results.length === 0 ? (
          <p>No users found</p>
        ) : (
          results.map((u) => {
            const invited = invitations.some(
              (i) => i.to === u.email && i.from === currentUser.email
            );

            return (
              <div key={u.id} style={styles.card}>
                <h3>{u.firstName} {u.lastName}</h3>
                <p>{u.email}</p>
                <p style={{ color: "#aaa" }}>{u.role}</p>

                {!invited ? (
                  <button
                    style={styles.button}
                    onClick={() => handleInvite(u)}
                  >
                    Send Invitation
                  </button>
                ) : (
                  <button
                    style={styles.cancel}
                    onClick={() => handleUninvite(u.email)}
                  >
                    Cancel Invitation
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>
        <div style={styles.formCard}>
          <h2>Invite Collaborators / Instructors</h2>

          <input
            style={styles.input}
            placeholder="Search by first name, last name, or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button style={styles.button} onClick={handleSearch}>
            Search
          </button>

          <p style={{ fontSize: "12px", color: "#777" }}>
            Only instructors of the selected course can be invited
          </p>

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

export default SearchUsers;

const styles = {
  container: { display: "flex", height: "100vh" },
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
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "15px",
    border: "none"
  },
  link: {
    marginTop: "10px",
    background: "none",
    border: "none",
    color: "#6a85f1",
    cursor: "pointer"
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
  }
};