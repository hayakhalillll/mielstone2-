import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin() {
    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    let role = "";

    if (email.endsWith("@student.guc.edu.eg")) {
      role = "student";
    } else if (email.endsWith("@guc.edu.eg")) {
      role = "instructor";
    } else if (email.endsWith("@admin.com")) {
      role = "admin";
    } else {
      role = "employer";
    }

    if (role === "admin") {
      const adminUser = {
        email,
        role
      };

      localStorage.setItem("currentUser", JSON.stringify(adminUser));
      
      navigate("/dashboard");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      user => user.email === email && user.password === password
    );

    if (!foundUser) {
      setError("Invalid email or password OR user not registered");
      return;
    }

    const currentUser = {
      ...foundUser,
      role
    };

    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    
    navigate("/dashboard");
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <div style={styles.header}>
          <h1 style={styles.title}>Welcome Back 👋</h1>
          <p style={styles.subtitle}>Login to continue</p>
        </div>

        {error && <p style={styles.error}>{error}</p>}

        <input
          style={styles.input}
          placeholder="Email address"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleLogin}>
          Sign In
        </button>

        <div style={styles.linksContainer}>
          <p style={styles.link} onClick={() => navigate("/forgot-password")}>
            Forgot Password?
          </p>

          <p style={styles.link} onClick={() => navigate("/register-user")}>
            Create Account
          </p>

          <p style={styles.link} onClick={() => navigate("/register-employer")}>
            Register as Employer
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;

const styles = {
 container: {
  height: "100vh",
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f5f7fb",
  overflow: "hidden" // 🔥 prevents scroll
},

  card: {
  width: "350px",
  maxWidth: "900px", // 🔥 controls how wide it gets (increase if you want)
  height: "100vh",   // 🔥 full height
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "18px",
  padding: "40px",
  background: "transparent" // 🔥 removes card feeling completely
},

  header: {
  marginBottom: "20px",
  textAlign: "center" // 🔥 center everything
},

  title: {
    margin: 0,
    fontSize: "26px",
    fontWeight: "700",
    color: "#1e293b"
  },

  subtitle: {
    margin: 0,
    fontSize: "14px",
    color: "#64748b"
  },

  input: {
  width: "100%",
  maxWidth: "500px", // 🔥 keeps it clean (not too wide)
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #e2e8f0",
  background: "#ffffff",
  fontSize: "14px"
},
  button: {
  width: "100%",
  maxWidth: "500px",   // same as inputs
  marginTop: "20px",
  background: "linear-gradient(135deg, #7c3aed, #6366f1)",
  color: "white",
  padding: "14px",
  border: "none",
  borderRadius: "12px",
  fontWeight: "600",
  fontSize: "15px",
  cursor: "pointer"
},

  linksContainer: {
    marginTop: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    textAlign: "center"
  },

  link: {
    fontSize: "13px",
    color: "#6366f1",
    cursor: "pointer"
  },

  error: {
    color: "#ef4444",
    fontSize: "13px",
    marginTop: "5px"
  }
};