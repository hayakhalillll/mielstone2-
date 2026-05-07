import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterUser() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleRegister() {
    setError("");

    if (!firstName || !lastName || !email || !password) {
      setError("Please fill all fields");
      return;
    }

    let role = "";

    if (email.endsWith("@student.guc.edu.eg")) {
      role = "student";
    } 
    else if (email.endsWith("@guc.edu.eg")) {
      role = "instructor";
    } 
    else {
      setError("Invalid email. Use @student.guc.edu.eg or @guc.edu.eg");
      return;
    }

    const newUser = {
      firstName,
      lastName,
      email,
      password,
      role
    };

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // check if user already exists
    const exists = users.find(user => user.email === email);
    if (exists) {
      setError("User already exists");
      return;
    }

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // ✅🔥 IMPORTANT: SET CURRENT USER
    localStorage.setItem("currentUser", JSON.stringify({
      id: email,   // unique identifier
      role: role,
      name: firstName + " " + lastName
    }));

    alert("Registered successfully!");
    navigate("/"); // go to login
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Register (Student / Instructor)</h2>

        {error && <p style={styles.error}>{error}</p>}

        <input
          style={styles.input}
          placeholder="First Name"
          onChange={(e) => setFirstName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Last Name"
          onChange={(e) => setLastName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleRegister}>
          Register
        </button>

        <button style={styles.link} onClick={() => navigate("/")}>
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default RegisterUser;

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    background: "#f5f5f5",
    padding: "30px",
    borderRadius: "20px",
    width: "300px",
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "15px",
    border: "none"
  },
  button: {
    background: "#a178df",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "15px",
    marginTop: "10px",
    cursor: "pointer"
  },
  link: {
    marginTop: "10px",
    background: "none",
    border: "none",
    color: "#6a85f1",
    cursor: "pointer"
  },
  error: {
    color: "red"
  }
};