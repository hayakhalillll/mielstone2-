import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function EmployerProfile() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const [bio, setBio] = useState("");
  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const [location, setLocation] = useState("");

  const [image, setImage] = useState("");

  // ✅ NEW (PDF)
  const [pdf, setPdf] = useState("");
  const [pdfName, setPdfName] = useState("");

  // ✅ ADDED
  const [status, setStatus] = useState("not submitted");

  useEffect(() => {
    if (!currentUser) {
      navigate("/");
      return;
    }

    const data = JSON.parse(localStorage.getItem("employerProfile")) || {};

    if (data[currentUser.email]) {
      const p = data[currentUser.email];

      setBio(p.bio || "");
      setAddress(p.address || "");
      setContact(p.contact || "");
      setLocation(p.location || "");
      setImage(p.image || "");

      // ✅ load pdf
      setPdf(p.pdf || "");
      setPdfName(p.pdfName || "");

      // ✅ ADDED
      setStatus(p.status || "not submitted");
    }
  }, [navigate]);

  function handleSave() {
    let data = JSON.parse(localStorage.getItem("employerProfile")) || {};

    data[currentUser.email] = {
      bio,
      address,
      contact,
      location,
      image,
      pdf,
      pdfName,
      status: "pending"
    };

    localStorage.setItem("employerProfile", JSON.stringify(data));

    // ✅ ADDED
    setStatus("pending");

    alert("Company profile saved!");
  }

  function handleDelete() {
    let data = JSON.parse(localStorage.getItem("employerProfile")) || {};

    delete data[currentUser.email];

    localStorage.setItem("employerProfile", JSON.stringify(data));

    setBio("");
    setAddress("");
    setContact("");
    setLocation("");
    setImage("");
    setPdf("");
    setPdfName("");

    // ✅ ADDED
    setStatus("not submitted");

    alert("Profile removed");
  }

  function handleMapClick(e) {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const coords = `X:${Math.round(x)} , Y:${Math.round(y)}`;
    setLocation(coords);
  }

  function handleImageUpload(e) {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    if (file) reader.readAsDataURL(file);
  }

  // ✅ PDF upload function
  function handlePdfUpload(e) {
    const file = e.target.files[0];

    if (file && file.type === "application/pdf") {
      const reader = new FileReader();

      reader.onloadend = () => {
        setPdf(reader.result);
        setPdfName(file.name);
      };

      reader.readAsDataURL(file);
    } else {
      alert("Please upload a PDF file only");
    }
  }

  return (
    <div style={styles.container}>

      {/* LEFT PREVIEW */}
      <div style={styles.left}>
        <label style={{ cursor: "pointer" }}>
          {image ? (
            <img src={image} alt="logo" style={styles.avatar} />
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

        <h2>{currentUser?.companyName || "Company"}</h2>
        <p style={{ color: "#aaa" }}>Employer</p>

        <h3>Bio</h3>
        <p>{bio || "No bio yet"}</p>

        <h3>Address</h3>
        <p>{address || "No address"}</p>

        <h3>Contact</h3>
        <p>{contact || "No contact info"}</p>

        <h3>Location</h3>
        <p>{location || "Not selected"}</p>

        {/* ✅ show uploaded file */}
        <h3>Document</h3>
        <p>{pdfName || "No document uploaded"}</p>
      </div>

      {/* RIGHT FORM */}
      <div style={styles.right}>
        <h2>Company Profile</h2>

        <label>Company Bio</label>
        <textarea
          style={styles.input}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        <label>Address</label>
        <input
          style={styles.input}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <label>Contact Info</label>
        <input
          style={styles.input}
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />

        <label>Choose Location (click map)</label>
        <div style={styles.map} onClick={handleMapClick}>
          Click anywhere to set location
        </div>

        <p><b>Selected:</b> {location}</p>

        {/* ✅ PDF upload */}
        <label>Upload Tax Certificate (PDF)</label>
        <input type="file" accept="application/pdf" onChange={handlePdfUpload} />
        <p>{pdfName}</p>

        {/* ✅ FIXED STATUS */}
        <p style={{ color: "orange" }}>
          Status: {status}
        </p>

        <button style={styles.button} onClick={handleSave}>
          Save / Update
        </button>

        <button style={styles.delete} onClick={handleDelete}>
          Remove Profile
        </button>

        <button style={styles.link} onClick={() => navigate("/dashboard")}>
          Back
        </button>
      </div>
    </div>
  );
}

export default EmployerProfile;

const styles = {
  container: { display: "flex", height: "100vh" },
  left: { width: "30%", background: "#1e2a38", color: "white", padding: "30px" },
  right: { width: "70%", padding: "40px", background: "#f5f5f5" },
  input: { width: "100%", padding: "10px", margin: "5px 0" },
  map: {
    height: "150px",
    background: "#ddd",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    marginBottom: "10px"
  },
  button: { marginTop: "10px", padding: "10px", background: "#a178df", color: "white", border: "none" },
  delete: { marginTop: "10px", padding: "10px", background: "red", color: "white", border: "none" },
  link: { marginTop: "10px", background: "none", border: "none", color: "#6a85f1" },
  avatar: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    background: "#ccc",
    marginBottom: "20px",
    objectFit: "cover"
  }
};