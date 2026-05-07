import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterEmployer() {
  const navigate = useNavigate();

  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleRegister() {
    setError("");

    if (!companyName || !email || !password) {
      setError("Please fill all fields");
      return;
    }

    const newEmployer = {
      companyName,
      email,
      password,
      role: "employer"
    };

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(user => user.email === email);
    if (exists) {
      setError("User already exists");
      return;
    }

    users.push(newEmployer);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Employer registered successfully!");
    navigate("/");
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Register (Employer)</h2>

        {error && <p style={styles.error}>{error}</p>}

        <input style={styles.input} placeholder="Company Name" onChange={(e) => setCompanyName(e.target.value)} />
        <input style={styles.input} placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input style={styles.input} type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

        <button style={styles.button} onClick={handleRegister}>Register</button>

        <button style={styles.link} onClick={() => navigate("/")}>
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default RegisterEmployer;

const styles = {
  container: { height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" },
  card: { background: "#f5f5f5", padding: "30px", borderRadius: "20px", width: "300px", textAlign: "center" },
  input: { width: "100%", padding: "10px", margin: "10px 0", borderRadius: "15px", border: "none" },
  button: { background: "#a178df", color: "white", padding: "10px", border: "none", borderRadius: "15px", marginTop: "10px" },
  link: { marginTop: "10px", background: "none", border: "none", color: "#6a85f1", cursor: "pointer" },
  error: { color: "red" }
};