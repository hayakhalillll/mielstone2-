import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function InstructorProjects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [projectInputs, setProjectInputs] = useState({});
  const [taskInputs, setTaskInputs] = useState({});
  const [ratings, setRatings] = useState({});

  // ================= LOAD PROJECTS =================
  useEffect(() => {
    let saved = JSON.parse(localStorage.getItem("projects")) || [];

    // FIX OLD STRUCTURE
    saved = saved.map((p) => ({
      ...p,

      rating: p.rating || "",

      feedback: Array.isArray(p.feedback)
        ? p.feedback
        : [],

      tasks: Array.isArray(p.tasks)
        ? p.tasks.map((t) => ({
            ...t,
            comments: Array.isArray(t.comments)
              ? t.comments
              : []
          }))
        : []
    }));

    setProjects(saved);
    localStorage.setItem("projects", JSON.stringify(saved));
  }, []);

  // ================= SAVE =================
  function saveProjects(updated) {
    setProjects(updated);
    localStorage.setItem("projects", JSON.stringify(updated));
  }

  // ================= PROJECT FEEDBACK =================

  // ADD
  function addProjectFeedback(index) {
    const text = projectInputs[index];

    if (!text) return;

    let updated = [...projects];

    updated[index].feedback.push(text);

    saveProjects(updated);

    setProjectInputs({
      ...projectInputs,
      [index]: ""
    });
  }

  // DELETE
  function deleteProjectFeedback(pIndex, fIndex) {
    let updated = [...projects];

    updated[pIndex].feedback.splice(fIndex, 1);

    saveProjects(updated);
  }

  // EDIT
  function editProjectFeedback(pIndex, fIndex) {
    const newText = prompt("Edit feedback");

    if (!newText) return;

    let updated = [...projects];

    updated[pIndex].feedback[fIndex] = newText;

    saveProjects(updated);
  }

  // ================= TASK COMMENTS =================

  // ADD
  function addTaskComment(pIndex, tIndex) {
    const text = taskInputs[`${pIndex}-${tIndex}`];

    if (!text) return;

    let updated = [...projects];

    updated[pIndex].tasks[tIndex].comments.push(text);

    saveProjects(updated);

    setTaskInputs({
      ...taskInputs,
      [`${pIndex}-${tIndex}`]: ""
    });
  }

  // DELETE
  function deleteTaskComment(pIndex, tIndex, cIndex) {
    let updated = [...projects];

    updated[pIndex].tasks[tIndex].comments.splice(cIndex, 1);

    saveProjects(updated);
  }

  // EDIT
  function editTaskComment(pIndex, tIndex, cIndex) {
    const newText = prompt("Edit comment");

    if (!newText) return;

    let updated = [...projects];

    updated[pIndex].tasks[tIndex].comments[cIndex] = newText;

    saveProjects(updated);
  }

  // ================= RATING =================
  function setProjectRating(index) {
    const value = ratings[index];

    if (!value) return;

    let updated = [...projects];

    updated[index].rating = value;

    saveProjects(updated);
  }

  return (
    <div style={styles.page}>
      
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={styles.sidebarTitle}>Instructor Panel</h2>

        <button
          style={styles.sidebarBtn}
          onClick={() => navigate("/dashboard")}
        >
          Dashboard
        </button>

        <button
          style={styles.sidebarBtn}
          onClick={() => navigate("/notifications")}
        >
          Notifications
        </button>

        <button
          style={styles.sidebarBtn}
          onClick={() => navigate("/messages")}
        >
          Messages
        </button>
      </div>

      {/* MAIN */}
      <div style={styles.main}>

        <div style={styles.header}>
          <h1 style={styles.title}>Manage Projects</h1>
          <p style={styles.subtitle}>
            Add feedback, comments and ratings
          </p>
        </div>

        {projects.length === 0 ? (
          <div style={styles.emptyCard}>
            No assigned projects
          </div>
        ) : (
          projects.map((p, pIndex) => (
            <div key={pIndex} style={styles.projectCard}>

              {/* PROJECT TITLE */}
              <div style={styles.projectTop}>
                <div>
                  <h2 style={styles.projectTitle}>
                    {p.title}
                  </h2>

                  <p style={styles.ratingText}>
                    ⭐ Rating: {p.rating || "Not rated"}
                  </p>
                </div>

                {/* RATING */}
                <div style={styles.ratingBox}>
                  <select
                    style={styles.select}
                    value={ratings[pIndex] || ""}
                    onChange={(e) =>
                      setRatings({
                        ...ratings,
                        [pIndex]: e.target.value
                      })
                    }
                  >
                    <option value="">Rate</option>

                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n} / 5
                      </option>
                    ))}
                  </select>

                  <button
                    style={styles.rateBtn}
                    onClick={() => setProjectRating(pIndex)}
                  >
                    Save
                  </button>
                </div>
              </div>

              {/* PROJECT FEEDBACK */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>
                  Project Feedback
                </h3>

                <div style={styles.inputRow}>
                  <input
                    style={styles.input}
                    placeholder="Add project feedback..."
                    value={projectInputs[pIndex] || ""}
                    onChange={(e) =>
                      setProjectInputs({
                        ...projectInputs,
                        [pIndex]: e.target.value
                      })
                    }
                  />

                  <button
                    style={styles.addBtn}
                    onClick={() => addProjectFeedback(pIndex)}
                  >
                    Add
                  </button>
                </div>

                {(p.feedback || []).map((f, fIndex) => (
                  <div key={fIndex} style={styles.feedbackCard}>

                    <span>{f}</span>

                    <div style={styles.actions}>
                      <button
                        style={styles.editBtn}
                        onClick={() =>
                          editProjectFeedback(pIndex, fIndex)
                        }
                      >
                        Edit
                      </button>

                      <button
                        style={styles.deleteBtn}
                        onClick={() =>
                          deleteProjectFeedback(pIndex, fIndex)
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* TASKS */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>
                  Tasks Feedback
                </h3>

                {(p.tasks || []).map((t, tIndex) => (
                  <div key={tIndex} style={styles.taskCard}>

                    <h4 style={styles.taskTitle}>
                      {t.name}
                    </h4>

                    <div style={styles.inputRow}>
                      <input
                        style={styles.input}
                        placeholder="Add task comment..."
                        value={
                          taskInputs[`${pIndex}-${tIndex}`] || ""
                        }
                        onChange={(e) =>
                          setTaskInputs({
                            ...taskInputs,
                            [`${pIndex}-${tIndex}`]:
                              e.target.value
                          })
                        }
                      />

                      <button
                        style={styles.addBtn}
                        onClick={() =>
                          addTaskComment(pIndex, tIndex)
                        }
                      >
                        Add
                      </button>
                    </div>

                    {(t.comments || []).map((c, cIndex) => (
                      <div
                        key={cIndex}
                        style={styles.commentCard}
                      >
                        <span>{c}</span>

                        <div style={styles.actions}>
                          <button
                            style={styles.editBtn}
                            onClick={() =>
                              editTaskComment(
                                pIndex,
                                tIndex,
                                cIndex
                              )
                            }
                          >
                            Edit
                          </button>

                          <button
                            style={styles.deleteBtn}
                            onClick={() =>
                              deleteTaskComment(
                                pIndex,
                                tIndex,
                                cIndex
                              )
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default InstructorProjects;

const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "#f4f6f9",
    fontFamily: "Segoe UI"
  },

  // SIDEBAR
  sidebar: {
    width: "250px",
    background: "linear-gradient(180deg,#8b5cf6,#6d7dfb)",
    padding: "25px",
    color: "white"
  },

  sidebarTitle: {
    marginBottom: "30px",
    fontSize: "28px"
  },

  sidebarBtn: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    marginBottom: "12px",
    background: "rgba(255,255,255,0.18)",
    color: "white",
    fontSize: "15px",
    cursor: "pointer"
  },

  // MAIN
  main: {
    flex: 1,
    padding: "40px"
  },

  header: {
    marginBottom: "30px"
  },

  title: {
    fontSize: "34px",
    marginBottom: "5px"
  },

  subtitle: {
    color: "#6b7280"
  },

  emptyCard: {
    background: "white",
    padding: "30px",
    borderRadius: "18px"
  },

  projectCard: {
    background: "white",
    borderRadius: "22px",
    padding: "28px",
    marginBottom: "25px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.06)"
  },

  projectTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px"
  },

  projectTitle: {
    fontSize: "26px",
    marginBottom: "6px"
  },

  ratingText: {
    color: "#6b7280"
  },

  ratingBox: {
    display: "flex",
    gap: "10px",
    alignItems: "center"
  },

  select: {
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #ddd"
  },

  rateBtn: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "10px",
    background: "#8b5cf6",
    color: "white",
    cursor: "pointer"
  },

  section: {
    marginTop: "25px"
  },

  sectionTitle: {
    marginBottom: "15px",
    fontSize: "20px"
  },

  inputRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "15px"
  },

  input: {
    flex: 1,
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    fontSize: "14px"
  },

  addBtn: {
    padding: "14px 20px",
    border: "none",
    borderRadius: "12px",
    background: "#8b5cf6",
    color: "white",
    cursor: "pointer"
  },

  feedbackCard: {
    background: "#f8fafc",
    borderRadius: "12px",
    padding: "14px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  taskCard: {
    background: "#f8fafc",
    borderRadius: "16px",
    padding: "18px",
    marginBottom: "18px"
  },

  taskTitle: {
    marginBottom: "14px"
  },

  commentCard: {
    background: "white",
    borderRadius: "10px",
    padding: "12px",
    marginTop: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  actions: {
    display: "flex",
    gap: "8px"
  },

  editBtn: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px",
    background: "#facc15",
    cursor: "pointer"
  },

  deleteBtn: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px",
    background: "#ef4444",
    color: "white",
    cursor: "pointer"
  }
};