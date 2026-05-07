import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function InstructorAccount() {
  const navigate = useNavigate();

  const [bio, setBio] = useState("");
  const [research, setResearch] = useState([]);
  const [education, setEducation] = useState([]);

  const [newResearch, setNewResearch] = useState("");
  const [newEducation, setNewEducation] = useState("");

  // ✅ ADDED
  const [image, setImage] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      navigate("/");
      return;
    }

    const data = JSON.parse(localStorage.getItem("instructorProfile")) || {};

    if (data[currentUser.email]) {
      setBio(data[currentUser.email].bio || "");
      setResearch(data[currentUser.email].research || []);
      setEducation(data[currentUser.email].education || []);
      setImage(data[currentUser.email].image || ""); // ✅ ADDED
    }
  }, [navigate]);

  function handleSave() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    let data = JSON.parse(localStorage.getItem("instructorProfile")) || {};

    data[currentUser.email] = {
      bio,
      research,
      education,
      image // ✅ ADDED
    };

    localStorage.setItem("instructorProfile", JSON.stringify(data));

    setNewResearch("");
    setNewEducation("");

    alert("Saved!");
  }

  function addResearch() {
    if (newResearch.trim()) {
      setResearch([...research, newResearch]);
      setNewResearch("");
    }
  }

  function removeResearch(index) {
    setResearch(research.filter((_, i) => i !== index));
  }

  function addEducation() {
    if (newEducation.trim()) {
      setEducation([...education, newEducation]);
      setNewEducation("");
    }
  }

  function removeEducation(index) {
    setEducation(education.filter((_, i) => i !== index));
  }

  // ✅ ADDED (upload function)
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
      {/* LEFT SIDE (LIVE PREVIEW) */}
      <div style={styles.left}>

        {/* ✅ ONLY THIS PART CHANGED */}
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

        <h2>{currentUser?.firstName || "Instructor Name"}</h2>
        <p style={{ color: "#aaa" }}>Instructor</p>

        <p>{currentUser?.email}</p>

        <h3>Biography</h3>
        <p>{bio || "No bio yet"}</p>

        <h3>Research</h3>
        {research.length === 0 ? (
          <p>No research added</p>
        ) : (
          research.map((r, i) => <p key={i}>• {r}</p>)
        )}

        <h3>Education</h3>
        {education.map((e, i) => <p key={i}>• {e}</p>)}
      </div>

      {/* RIGHT SIDE (FORM) */}
      <div style={styles.right}>
        <h2>Edit Profile</h2>

        <label>Biography</label>
        <textarea
          style={styles.input}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        {/* RESEARCH */}
        <label>Research Interests</label>
        <div style={styles.row}>
          <input
            style={styles.input}
            value={newResearch}
            onChange={(e) => setNewResearch(e.target.value)}
          />
          <button onClick={addResearch}>Add</button>
        </div>

        {research.map((r, i) => (
          <div key={i} style={styles.row}>
            <span>{r}</span>
            <button onClick={() => removeResearch(i)}>❌</button>
          </div>
        ))}

        {/* EDUCATION */}
        <label>Education</label>
        <div style={styles.row}>
          <input
            style={styles.input}
            value={newEducation}
            onChange={(e) => setNewEducation(e.target.value)}
          />
          <button onClick={addEducation}>Add</button>
        </div>

        {education.map((e, i) => (
          <div key={i} style={styles.row}>
            <span>{e}</span>
            <button onClick={() => removeEducation(i)}>❌</button>
          </div>
        ))}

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

export default InstructorAccount;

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
    objectFit: "cover" // ✅ keeps image nice
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "5px 0"
  },
  button: {
    marginTop: "20px",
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