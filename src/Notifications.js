import { useEffect, useState } from "react";

function Notifications() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("notifications")) || [];

    const myNotifications = all.filter(
      (n) => n.to === currentUser.email
    );

    setNotifications(myNotifications);
  }, []);

  // ✅ FIXED: use ID instead of index
  function markAsRead(id) {
    let all = JSON.parse(localStorage.getItem("notifications")) || [];

    all = all.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );

    localStorage.setItem("notifications", JSON.stringify(all));

    // ✅ refresh correctly
    const myNotifications = all.filter(
      (n) => n.to === currentUser.email
    );

    setNotifications(myNotifications);
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>Notifications</h2>

        {notifications.length === 0 ? (
          <p style={styles.empty}>No notifications</p>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              style={{
                ...styles.card,
                background: n.read ? "#f9fafb" : "#eef2ff",
                borderLeft: n.read
                  ? "4px solid transparent"
                  : "4px solid #8b5cf6"
              }}
            >
              <div style={styles.row}>
                <div>
                  <p style={styles.message}>{n.message}</p>
                  <span style={styles.date}>{n.date}</span>
                </div>

                <button
                  style={{
                    ...styles.readBtn,
                    background: n.read ? "#e5e7eb" : "#8b5cf6",
                    color: n.read ? "#6b7280" : "white",
                    cursor: n.read ? "default" : "pointer"
                  }}
                  onClick={() => !n.read && markAsRead(n.id)}
                >
                  {n.read ? "Read ✓" : "Mark as Read"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Notifications;

const styles = {
  page: {
  minHeight: "100vh",
  background: "#f4f6f9", // ✅ flat color (no shapes)
  padding: "1000px",
  overflow: "hidden" // 🔥 removes weird bottom shape
},

  container: {
  width: "100%",
  maxWidth: "1200px", // 🔥 wider
  margin: "0 auto"
},

  title: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "20px"
  },

  card: {
  width: "100%", // 🔥 full width
  padding: "18px",
  marginBottom: "14px",
  borderRadius: "14px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.05)"
},

  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  message: {
    fontSize: "15px",
    marginBottom: "5px"
  },

  date: {
    fontSize: "12px",
    color: "#6b7280"
  },

  empty: {
    color: "#9ca3af"
  },

  readBtn: {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    fontSize: "13px",
    transition: "0.2s"
  }
};