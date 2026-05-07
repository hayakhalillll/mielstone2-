import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function EmployerStats() {

  const navigate = useNavigate();

  // ✅ STATE FROM LOCAL STORAGE
  const [internshipsOverTime, setInternshipsOverTime] = useState([]);
  const [studentsCount, setStudentsCount] = useState(0);

  // ✅ LOAD FROM LOCAL STORAGE
  useEffect(() => {
    const savedInternshipsOverTime =
      JSON.parse(localStorage.getItem("internshipsOverTime")) || [];

    const savedStudentsCount =
      JSON.parse(localStorage.getItem("studentsCount")) || 0;

    setInternshipsOverTime(savedInternshipsOverTime);
    setStudentsCount(savedStudentsCount);
  }, []);

  return (
    <div style={styles.container}>

      {/* LEFT */}
      <div style={styles.left}>
        <h2>Company Statistics</h2>

        <div style={styles.card}>
          <h3>Total Students Interned</h3>
          <p style={styles.big}>{studentsCount}</p>
        </div>

        <div style={styles.card}>
          <h3>Internships Over Time</h3>

          {internshipsOverTime.length === 0 ? (
            <p style={styles.empty}>No data yet</p>
          ) : (
            internshipsOverTime.map((item, i) => (
              <div key={i} style={styles.item}>
                <span>{item.year}</span>
                <span>{item.count}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <div style={styles.box}>
          <h2>Insights</h2>
          <p>
            Track how your company engages with students and internships over time.
          </p>

          <button onClick={() => navigate("/dashboard")} style={styles.back}>
            Back
          </button>
        </div>
      </div>

    </div>
  );
}

export default EmployerStats;

const styles = {
  container: { display: "flex", height: "100vh" },

  left: {
    width: "40%",
    background: "#1e2a38",
    color: "white",
    padding: "30px"
  },

  right: {
    width: "60%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #e0e0e0 50%, #6a85f1 50%)"
  },

  box: {
    background: "#f5f5f5",
    padding: "30px",
    borderRadius: "20px",
    width: "400px",
    textAlign: "center"
  },

  card: {
    background: "#2c3e50",
    padding: "15px",
    borderRadius: "10px",
    marginTop: "15px"
  },

  big: {
    fontSize: "30px",
    fontWeight: "bold"
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "5px"
  },

  empty: { color: "#ccc" },

  back: {
    marginTop: "10px",
    border: "none",
    background: "none",
    color: "#6a85f1",
    cursor: "pointer"
  }
};