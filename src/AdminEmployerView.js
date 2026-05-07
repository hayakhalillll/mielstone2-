import { useNavigate } from "react-router-dom";

function AdminEmployerView() {
  const navigate = useNavigate();

  const employer = JSON.parse(localStorage.getItem("selectedEmployer"));


  if (!employer) {
    return <h2>No employer selected</h2>;
  }

  return (
    <div style={styles.container}>

      {/* LEFT */}
      <div style={styles.left}>
        <h2>{employer.companyName || "Company"}</h2>
        <p style={{ color: "#aaa" }}>Employer</p>

        <p>{employer.email}</p>

        <h3>Status</h3>
        <p>{employer.status}</p>

        <h3>Document</h3>
       <p>{employer.pdfName || "No file"}</p>

{employer.pdf && (
  <>
    {/* VIEW */}
    <button
      style={styles.view}
      onClick={() => window.open(employer.pdf, "_blank")}
    >
      👁 View Document
    </button>

    {/* DOWNLOAD */}
    <a
      href={employer.pdf}
      download={employer.pdfName || "document.pdf"}
      style={styles.download}
    >
      ⬇ Download Document
    </a>
  </>
)}
      </div>

      {employer.status === "pending" && (
  <>
    <button
      style={styles.accept}
      onClick={() => updateStatus("approved")}
    >
      ✅ Accept
    </button>

    <button
      style={styles.reject}
      onClick={() => updateStatus("rejected")}
    >
      ❌ Reject
    </button>
  </>
)}

      {/* RIGHT */}
      <div style={styles.right}>
        <h2>Company Details</h2>

        <h4>Bio</h4>
        <p>{employer.bio || "No bio"}</p>

        <h4>Address</h4>
        <p>{employer.address || "No address"}</p>

        <h4>Contact</h4>
        <p>{employer.contact || "No contact"}</p>

        <h4>Location</h4>
        <p>{employer.location || "No location"}</p>

        <button style={styles.button} onClick={() => navigate("/admin-employers")}>
          Back
        </button>
      </div>

    </div>
  );
  function updateStatus(newStatus) {
  let data = JSON.parse(localStorage.getItem("employerProfile")) || {};

  if (data[employer.email]) {
    data[employer.email].status = newStatus;
    localStorage.setItem("employerProfile", JSON.stringify(data));
  }

  alert("Status updated to " + newStatus);

  navigate("/admin-employers");
}
}

export default AdminEmployerView;

const styles = {
  container: { display: "flex", height: "100vh" },
  left: { width: "30%", background: "#1e2a38", color: "white", padding: "30px" },
  right: { width: "70%", padding: "40px", background: "#f5f5f5" },
  button: {
    marginTop: "20px",
    padding: "10px",
    background: "#a178df",
    color: "white",
    border: "none"
  },
  view: {
  marginTop: "10px",
  padding: "10px",
  background: "#6a85f1",
  color: "white",
  border: "none",
  display: "block"
},
download: {
  marginTop: "10px",
  padding: "10px",
  background: "#a178df",
  color: "white",
  textDecoration: "none",
  display: "inline-block"
}
  };

