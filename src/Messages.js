import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Messages() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  // 🔥 LOAD USERS
  useEffect(() => {
    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const filtered = allUsers.filter((u) => u.email !== currentUser.email);
    setUsers(filtered);
  }, []);

  // 🔥 LOAD MESSAGES WHEN USER SELECTED
  useEffect(() => {
    if (!selectedUser) return;

    const all = JSON.parse(localStorage.getItem("messages")) || [];

    const filtered = all.filter(
      (m) =>
        (m.from === currentUser.email && m.to === selectedUser.email) ||
        (m.to === currentUser.email && m.from === selectedUser.email)
    );

    setMessages(filtered);
  }, [selectedUser]);

  // 🔥 SEND MESSAGE
  function sendMessage() {
    if (!newMessage.trim() || !selectedUser) return;

    const message = {
      id: Date.now(),
      from: currentUser.email,
      to: selectedUser.email,
      text: newMessage,
      date: new Date().toLocaleString()
    };

    const allMessages = JSON.parse(localStorage.getItem("messages")) || [];
    const updatedMessages = [...allMessages, message];

    localStorage.setItem("messages", JSON.stringify(updatedMessages));

    // ✅ ONLY update current chat
    const filtered = updatedMessages.filter(
      (m) =>
        (m.from === currentUser.email && m.to === selectedUser.email) ||
        (m.to === currentUser.email && m.from === selectedUser.email)
    );

    setMessages(filtered);

    // 🔔 NOTIFICATION
    const notification = {
      id: Date.now(),
      to: selectedUser.email,
      message: `New message from ${currentUser.email}`,
      date: new Date().toLocaleString(),
      read: false
    };

    const allNotifications =
      JSON.parse(localStorage.getItem("notifications")) || [];

    localStorage.setItem(
      "notifications",
      JSON.stringify([notification, ...allNotifications]) // 🔥 newest on top
    );

    setNewMessage("");
  }

  return (
    <div style={styles.page}>
      {/* LEFT SIDE */}
      <div style={styles.sidebar}>
        <h3 style={styles.sidebarTitle}>Chats</h3>

        {users.map((u) => {
          const allMessages =
            JSON.parse(localStorage.getItem("messages")) || [];

          const userMessages = allMessages.filter(
            (m) =>
              (m.from === u.email && m.to === currentUser.email) ||
              (m.to === u.email && m.from === currentUser.email)
          );

          const last = userMessages[userMessages.length - 1];

          return (
            <div
              key={u.email}
              style={{
                ...styles.chatItem,
                background:
                  selectedUser?.email === u.email ? "#f3f4f6" : "white"
              }}
              onClick={() => setSelectedUser(u)}
            >
              <p style={styles.name}>{u.name || u.email}</p>
              <span style={styles.preview}>
                {last ? last.text : "No messages yet"}
              </span>
            </div>
          );
        })}
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.chatArea}>
        {selectedUser ? (
          <>
            <div style={styles.chatHeader}>
              {selectedUser.name || selectedUser.email}
            </div>

            <div style={styles.messages}>
              {messages.map((m, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.message,
                    alignSelf:
                      m.from === currentUser.email
                        ? "flex-end"
                        : "flex-start",
                    background:
                      m.from === currentUser.email
                        ? "#8b5cf6"
                        : "#e5e7eb",
                    color:
                      m.from === currentUser.email ? "white" : "#111"
                  }}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div style={styles.inputArea}>
              <input
                style={styles.input}
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />

              <button style={styles.sendBtn} onClick={sendMessage}>
                ➤
              </button>
            </div>
          </>
        ) : (
          <div style={styles.emptyChat}>
            Select a chat to start messaging
          </div>
        )}
      </div>
    </div>
  );
}

export default Messages;

const styles = {
  page: {
    display: "flex",
    height: "100vh",
    fontFamily: "Segoe UI, sans-serif"
  },

  sidebar: {
    width: "280px",
    borderRight: "1px solid #eee",
    background: "#fff",
    overflowY: "auto"
  },

  sidebarTitle: {
    padding: "18px",
    fontWeight: "600",
    fontSize: "16px",
    borderBottom: "1px solid #eee"
  },

  chatItem: {
    padding: "14px",
    borderBottom: "1px solid #f1f1f1",
    cursor: "pointer",
    transition: "0.2s"
  },

  name: {
    fontWeight: "500",
    marginBottom: "3px"
  },

  preview: {
    fontSize: "12px",
    color: "#6b7280"
  },

  chatArea: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    background: "#f9fafb"
  },

  chatHeader: {
    padding: "16px",
    borderBottom: "1px solid #eee",
    fontWeight: "600",
    background: "#fff"
  },

  messages: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    gap: "10px",
    overflowY: "auto"
  },

  message: {
    padding: "10px 14px",
    borderRadius: "14px",
    maxWidth: "60%",
    fontSize: "14px"
  },

  inputArea: {
    display: "flex",
    padding: "12px",
    borderTop: "1px solid #eee",
    background: "#fff"
  },

  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "20px",
    border: "1px solid #ddd",
    outline: "none"
  },

  sendBtn: {
    marginLeft: "10px",
    padding: "12px 16px",
    borderRadius: "50%",
    border: "none",
    background: "#8b5cf6",
    color: "white",
    cursor: "pointer"
  },

  emptyChat: {
    margin: "auto",
    color: "#9ca3af",
    fontSize: "14px"
  }
};