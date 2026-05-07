import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Account() {
  const navigate = useNavigate();

  const [major, setMajor] = useState("");
  const [skills, setSkills] = useState([]);
  const [linkedin, setLinkedin] = useState("");

  const [newSkill, setNewSkill] = useState("");
  const [image, setImage] = useState("");

  // ✅ NEW
  const [visibility, setVisibility] = useState("public");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      navigate("/");
      return;
    }

    const data = JSON.parse(localStorage.getItem("studentProfile")) || {};

    if (data[currentUser.email]) {
      setMajor(data[currentUser.email].major || "");
      setSkills(data[currentUser.email].skills || []);
      setLinkedin(data[currentUser.email].linkedin || "");
      setImage(data[currentUser.email].image || "");

      // ✅ LOAD VISIBILITY
      setVisibility(data[currentUser.email].visibility || "public");
    }
  }, [navigate]);

  function handleSave() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    let data = JSON.parse(localStorage.getItem("studentProfile")) || {};

    data[currentUser.email] = {
      major,
      skills,
      linkedin,
      image,
      visibility // ✅ SAVE IT
    };

    localStorage.setItem("studentProfile", JSON.stringify(data));

    alert("Saved!");
  }

  function addSkill() {
    if (newSkill.trim()) {
      setSkills([...skills, newSkill]);
      setNewSkill("");
    }
  }

  function removeSkill(index) {
    setSkills(skills.filter((_, i) => i !== index));
  }

  function handleImageUpload(e) {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    if (file) reader.readAsDataURL(file);
  }

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div style={styles.container}>

      {/* LEFT SIDE */}
      <div style={styles.left}>

        {/* IMAGE */}
        <label style={{ cursor: "pointer" }}>
          {image ? (
            <img src={image} alt="profile" style={styles.avatar} />
          ) : (
            <div style={styles.avatar}></div>
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: "none" }}
          />
        </label>

        <h2>{currentUser?.firstName || "Student Name"}</h2>
        <p style={{ color: "#aaa" }}>Student</p>
        <p>{currentUser?.email}</p>

        {/* ✅ VISIBILITY DISPLAY */}
        <h3>Portfolio Visibility</h3>
        <p>
          {visibility === "public" ? "🔓 Public" : "🔒 Private"}
        </p>

        <h3>Major</h3>
        <p>{major || "Not added yet"}</p>

        <h3>Skills</h3>
        {skills.length === 0 ? (
          <p>No skills yet</p>
        ) : (
          skills.map((s, i) => <p key={i}>• {s}</p>)
        )}

        <h3>LinkedIn (CV)</h3>
        <p>{linkedin || "No link added"}</p>
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>
        <h2>Edit Profile</h2>

        <label>Major</label>
        <input
          style={styles.input}
          value={major}
          onChange={(e) => setMajor(e.target.value)}
        />

        {/* SKILLS */}
        <label>Skills</label>
        <div style={styles.row}>
          <input
            style={styles.input}
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
          />
          <button onClick={addSkill}>Add</button>
        </div>

        {skills.map((s, i) => (
          <div key={i} style={styles.row}>
            <span>{s}</span>
            <button onClick={() => removeSkill(i)}>❌</button>
          </div>
        ))}

        {/* LINKEDIN */}
        <label>LinkedIn (CV)</label>
        <input
          style={styles.input}
          value={linkedin}
          onChange={(e) => setLinkedin(e.target.value)}
        />

        {/* ✅ VISIBILITY SWITCH */}
        <label>Portfolio Visibility</label>
        <button
          onClick={() =>
            setVisibility(visibility === "public" ? "private" : "public")
          }
          style={styles.button}
        >
          {visibility === "public" ? "🔓 Set Private" : "🔒 Set Public"}
        </button>

        <button style={styles.button} onClick={handleSave}>
          Save
        </button>

        <button style={styles.link} onClick={() => navigate("/dashboard")}>
          Back
        </button>
      </div>

    </div>
  );
}

export default Account;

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
    padding: "40px",
    background: "#f5f5f5"
  },
  avatar: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    background: "#ccc",
    marginBottom: "20px",
    objectFit: "cover"
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "5px 0"
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    background: "#a178df",
    color: "white",
    border: "none"
  },
  link: {
    marginTop: "10px",
    background: "none",
    border: "none",
    color: "#6a85f1"
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "5px"
  }
};