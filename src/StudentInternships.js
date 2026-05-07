import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function StudentInternships() {

  const navigate = useNavigate();

  const [internships, setInternships] = useState([]);

  const [searchTitle, setSearchTitle] = useState("");
  const [searchCompany, setSearchCompany] = useState("");

  const [filterCompany, setFilterCompany] = useState("");
  const [filterDuration, setFilterDuration] = useState("");

  const [selected, setSelected] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [results, setResults] = useState([]);

  // SUCCESS MESSAGE
  const [message, setMessage] = useState("");

  // LOAD DATA
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("internships")) || [];
    setInternships(data);
  }, []);

  useEffect(() => {
    setResults(internships);
  }, [internships]);

  // SEARCH + FILTER
  function handleSearch() {

    let filtered = internships.filter(
      (i) =>
        i.title?.toLowerCase().includes(searchTitle.toLowerCase()) &&
        i.company?.toLowerCase().includes(searchCompany.toLowerCase())
    );

    if (filterCompany) {
      filtered = filtered.filter((i) =>
        i.company?.toLowerCase().includes(filterCompany.toLowerCase())
      );
    }

    if (filterDuration) {
      filtered = filtered.filter((i) =>
        i.duration?.toLowerCase().includes(filterDuration.toLowerCase())
      );
    }

    setResults(filtered);
  }

  // SORT
  function sortByDate() {

    let sorted = [...results].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );

    setResults(sorted);
  }

  // SELECT INTERNSHIP
  function selectInternship(internship) {
    setSelected(internship);
  }

  // APPLY
  function apply() {

    if (!coverLetter || !selected) {
      setMessage("Please write a cover letter");

      setTimeout(() => {
        setMessage("");
      }, 2000);

      return;
    }

    const applications =
      JSON.parse(localStorage.getItem("applications")) || [];

    const newApp = {
      id: Date.now(),
      internshipId: selected.id,
      studentId: "student1",
      coverLetter,
      status: "pending"
    };

    applications.push(newApp);

    localStorage.setItem(
      "applications",
      JSON.stringify(applications)
    );

    setMessage("✅ Applied successfully!");

    setTimeout(() => {
      setMessage("");
    }, 2000);

    setCoverLetter("");
  }

  return (
    <div style={styles.container}>

      {/* LEFT SIDE */}
      <div style={styles.left}>

        <h2>Find Internships</h2>

        <input
          style={styles.input}
          placeholder="Search by title"
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Search by company"
          value={searchCompany}
          onChange={(e) => setSearchCompany(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Filter by company"
          value={filterCompany}
          onChange={(e) => setFilterCompany(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Filter by duration"
          value={filterDuration}
          onChange={(e) => setFilterDuration(e.target.value)}
        />

        <button style={styles.button} onClick={handleSearch}>
          Search / Filter
        </button>

        <button style={styles.button} onClick={sortByDate}>
          Sort by Date
        </button>

        {results.length === 0 ? (

          <p style={styles.empty}>
            No internships found
          </p>

        ) : (

          results.map((i) => (

            <div key={i.id} style={styles.card}>

              <h3>{i.title}</h3>

              <p>{i.company}</p>

              <p>{i.duration}</p>

              <button
                style={styles.viewBtn}
                onClick={() => selectInternship(i)}
              >
                View Details
              </button>

            </div>

          ))

        )}

      </div>

      {/* RIGHT SIDE */}
      <div style={styles.right}>

        <div style={styles.box}>

          {/* MESSAGE */}
          {message && (
            <div style={styles.message}>
              {message}
            </div>
          )}

          {selected ? (
            <>

              <h2>{selected.title}</h2>

              <p>
                <b>Company:</b> {selected.company}
              </p>

              <p>
                <b>Details:</b> {selected.details}
              </p>

              <p>
                <b>Duration:</b> {selected.duration}
              </p>

              <textarea
                style={styles.textarea}
                placeholder="Write your cover letter..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
              />

              <button
                style={styles.button}
                onClick={apply}
              >
                Apply
              </button>

            </>
          ) : (

            <p>Select an internship to view details</p>

          )}

          <button
            onClick={() => navigate("/dashboard")}
            style={styles.back}
          >
            Back
          </button>

        </div>

      </div>

    </div>
  );
}

export default StudentInternships;

const styles = {

  container: {
    display: "flex",
    height: "100vh"
  },

  left: {
    width: "40%",
    background: "#1e2a38",
    color: "white",
    padding: "30px",
    overflowY: "auto"
  },

  right: {
    width: "60%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #e0e0e0 50%, #6a85f1 50%)"
  },

  box: {
    background: "#f5f5f5",
    padding: "30px",
    borderRadius: "20px",
    width: "450px"
  },

  card: {
    background: "#2c3e50",
    padding: "15px",
    borderRadius: "10px",
    marginTop: "10px"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "none"
  },

  textarea: {
    width: "100%",
    height: "120px",
    marginTop: "15px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  button: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    background: "#7b5cf0",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },

  viewBtn: {
    marginTop: "10px",
    padding: "8px 14px",
    background: "#6a85f1",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  message: {
    background: "#d4edda",
    color: "#155724",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "15px",
    fontWeight: "600"
  },

  empty: {
    color: "#ccc",
    marginTop: "20px"
  },

  back: {
    marginTop: "15px",
    border: "none",
    background: "none",
    color: "#6a85f1",
    cursor: "pointer"
  }

};