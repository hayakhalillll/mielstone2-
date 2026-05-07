import { useEffect, useState } from "react";

function AdminEmployers() {
  const [employers, setEmployers] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("employerProfile")) || {};

    // convert object → array and filter pending
    const pendingEmployers = Object.entries(data)
      .filter(([email, info]) => info.status === "pending")
      .map(([email, info]) => ({
        email,
        ...info
      }));

    setEmployers(pendingEmployers);
  }, []);

  return (
    <div style={styles.container}>
      <h2>Pending Employers</h2>

      {employers.length === 0 ? (
        <p>No pending applications</p>
      ) : (
        employers.map((emp, i) => (
          <div key={i} style={styles.card}
  onClick={() => {
    localStorage.setItem("selectedEmployer", JSON.stringify(emp));
    window.location.href = "/admin-employer-view";
  }}>
            <h3>{emp.email}</h3>
            <p><b>Company:</b> {emp.companyName || "N/A"}</p>
            <p><b>Status:</b> {emp.status}</p>
            <p><b>Document:</b> {emp.pdfName}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminEmployers;

const styles = {
  container: {
    padding: "30px"
  },
  card: {
    background: "#eee",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "10px"
  }
};