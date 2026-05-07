import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function StudentProjects() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);

  const isCreator = true;

  // PROJECT
  const [title, setTitle] = useState("");
  const [course, setCourse] = useState("");
  const [github, setGithub] = useState("");
  const [report, setReport] = useState("");
  const [languages, setLanguages] = useState("");
  const [videoPreview, setVideoPreview] = useState("");
  const [thesisPreview, setThesisPreview] = useState("");

  const [editIndex, setEditIndex] = useState(null);

  // TASKS
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [taskAssignee, setTaskAssignee] = useState("");
  const [taskDeadline, setTaskDeadline] = useState("");
  const [taskStatus, setTaskStatus] = useState("pending");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const allProjects =
      JSON.parse(localStorage.getItem("projects")) || [];

    const myProjects = allProjects.filter(
      (p) => p.userEmail === currentUser.email
    );

    setProjects(myProjects);
  }, []);

  function handleVideoUpload(e) {
    const file = e.target.files[0];
    if (file) setVideoPreview(URL.createObjectURL(file));
  }

  function handleThesisUpload(e) {
    const file = e.target.files[0];
    if (file) setThesisPreview(URL.createObjectURL(file));
  }

  function handleSave() {
    if (!title || !course) {
      alert("Title and course required");
      return;
    }

    const allProjects =
      JSON.parse(localStorage.getItem("projects")) || [];

    let updatedUserProjects = [...projects];

    if (editIndex !== null) {
      updatedUserProjects[editIndex] = {
        ...updatedUserProjects[editIndex],
        title,
        course,
        github,
        report,
        languages,
        videoPreview,
        thesisPreview
      };
    } else {
      updatedUserProjects.push({
        id: Date.now(),
        title,
        course,
        github,
        report,
        languages,
        videoPreview,
        thesisPreview,
        visible: true,
        date: new Date().toLocaleDateString(),
        tasks: [],
        feedback: [],
        rating: null,
        userEmail: currentUser.email
      });

      setSelectedProject(updatedUserProjects.length - 1);
    }

    const otherUsersProjects = allProjects.filter(
      (p) => p.userEmail !== currentUser.email
    );

    const finalProjects = [
      ...otherUsersProjects,
      ...updatedUserProjects
    ];

    localStorage.setItem(
      "projects",
      JSON.stringify(finalProjects)
    );

    setProjects(updatedUserProjects);

    setTitle("");
    setCourse("");
    setGithub("");
    setReport("");
    setLanguages("");
    setVideoPreview("");
    setThesisPreview("");
    setEditIndex(null);
  }

  function handleEdit(index) {
    const p = projects[index];

    setTitle(p.title);
    setCourse(p.course);
    setGithub(p.github);
    setReport(p.report);
    setLanguages(p.languages);
    setVideoPreview(p.videoPreview || "");
    setThesisPreview(p.thesisPreview || "");
    setEditIndex(index);
    setSelectedProject(index);
  }

  function handleDelete(index) {
    const allProjects =
      JSON.parse(localStorage.getItem("projects")) || [];

    const updatedUserProjects = projects.filter(
      (_, i) => i !== index
    );

    const otherUsersProjects = allProjects.filter(
      (p) => p.userEmail !== currentUser.email
    );

    const finalProjects = [
      ...otherUsersProjects,
      ...updatedUserProjects
    ];

    localStorage.setItem(
      "projects",
      JSON.stringify(finalProjects)
    );

    setProjects(updatedUserProjects);
    setSelectedProject(null);
  }

  function toggleVisibility(index) {
    let updated = [...projects];

    updated[index].visible =
      !updated[index].visible;

    setProjects(updated);

    const allProjects =
      JSON.parse(localStorage.getItem("projects")) || [];

    const otherUsersProjects = allProjects.filter(
      (p) => p.userEmail !== currentUser.email
    );

    localStorage.setItem(
      "projects",
      JSON.stringify([
        ...otherUsersProjects,
        ...updated
      ])
    );
  }

  // TASKS
  function addTask() {
    if (projects.length === 0) {
      alert("Create a project first");
      return;
    }

    if (selectedProject === null) {
      alert("Select a project first");
      return;
    }

    if (!taskTitle) {
      alert("Task title required");
      return;
    }

    let updated = [...projects];

    updated[selectedProject].tasks.push({
      title: taskTitle,
      desc: taskDesc,
      assignee: taskAssignee,
      deadline: taskDeadline,
      status: taskStatus,
      comments: []
    });

    setProjects(updated);

    const allProjects =
      JSON.parse(localStorage.getItem("projects")) || [];

    const otherUsersProjects = allProjects.filter(
      (p) => p.userEmail !== currentUser.email
    );

    localStorage.setItem(
      "projects",
      JSON.stringify([
        ...otherUsersProjects,
        ...updated
      ])
    );

    setTaskTitle("");
    setTaskDesc("");
    setTaskAssignee("");
    setTaskDeadline("");
    setTaskStatus("pending");
  }

  function deleteTask(pIndex, tIndex) {
    let updated = [...projects];

    updated[pIndex].tasks.splice(tIndex, 1);

    setProjects(updated);
  }

  function changeTaskStatus(
    pIndex,
    tIndex,
    newStatus
  ) {
    let updated = [...projects];

    updated[pIndex].tasks[tIndex].status =
      newStatus;

    setProjects(updated);
  }

  function moveTaskUp(pIndex, tIndex) {
    if (!isCreator) return;
    if (tIndex === 0) return;

    let updated = [...projects];
    let tasks = updated[pIndex].tasks;

    [tasks[tIndex], tasks[tIndex - 1]] = [
      tasks[tIndex - 1],
      tasks[tIndex]
    ];

    setProjects(updated);
  }

  function moveTaskDown(pIndex, tIndex) {
    if (!isCreator) return;

    let updated = [...projects];
    let tasks = updated[pIndex].tasks;

    if (tIndex === tasks.length - 1) return;

    [tasks[tIndex], tasks[tIndex + 1]] = [
      tasks[tIndex + 1],
      tasks[tIndex]
    ];

    setProjects(updated);
  }

  return (
    <div style={styles.container}>

      {/* LEFT */}
      <div style={styles.left}>
        <h2 style={styles.sideTitle}>
          My Projects
        </h2>

        {projects.length === 0 ? (
          <p>No projects yet</p>
        ) : (
          projects.map((p, i) => (
            <div key={i} style={styles.card}>

              <h3
                onClick={() =>
                  setSelectedProject(i)
                }
                style={{
                  cursor: "pointer",
                  color:
                    selectedProject === i
                      ? "#c084fc"
                      : "white"
                }}
              >
                {p.title}
              </h3>

              <p style={styles.courseText}>
                {
                  (
                    JSON.parse(
                      localStorage.getItem(
                        "courses"
                      )
                    ) || []
                  ).find(
                    (c) => c.id === p.course
                  )?.name || "Unknown"
                }
              </p>

              <p style={styles.visibility}>
                {p.visible
                  ? "Public 👁"
                  : "Private 🔒"}
              </p>
              {p.flagged && (
  <div style={styles.flagBox}>

    <p style={styles.flagTitle}>
      Project Flagged 🚫
    </p>

    <p>
      <b>Reason:</b> {p.reason}
    </p>

    <p style={styles.flagText}>
      This project is currently deactivated.
    </p>

  </div>
)}

              <button
                style={styles.smallBtn}
                onClick={() =>
                  toggleVisibility(i)
                }
              >
                Toggle Visibility
              </button>

              <h4 style={styles.sectionTitle}>
                Tasks
              </h4>

              {p.tasks.length === 0 ? (
                <p>No tasks</p>
              ) : (
                p.tasks.map((t, j) => (
                  <div
                    key={j}
                    style={styles.subCard}
                  >
                    <b>{t.title}</b>

                    <p>{t.desc}</p>

                    <p>
                      Status:
                      <span
                        style={{
                          marginLeft: "6px",
                          color:
                            t.status ===
                            "completed"
                              ? "#4ade80"
                              : t.status ===
                                "postponed"
                              ? "#facc15"
                              : "#fff"
                        }}
                      >
                        {t.status}
                      </span>
                    </p>

                    {/* TASK COMMENTS */}
                    <div
                      style={
                        styles.commentSection
                      }
                    >
                      <h5>
                        Instructor Comments
                      </h5>

                      {t.comments &&
                      t.comments.length >
                        0 ? (
                        t.comments.map(
                          (
                            comment,
                            cIndex
                          ) => (
                            <div
                              key={cIndex}
                              style={
                                styles.commentCard
                              }
                            >
                              {comment}
                            </div>
                          )
                        )
                      ) : (
                        <p
                          style={
                            styles.emptyText
                          }
                        >
                          No comments
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() =>
                        changeTaskStatus(
                          i,
                          j,
                          "pending"
                        )
                      }
                    >
                      Pending
                    </button>

                    <button
                      onClick={() =>
                        changeTaskStatus(
                          i,
                          j,
                          "postponed"
                        )
                      }
                    >
                      Postpone
                    </button>

                    <button
                      onClick={() =>
                        changeTaskStatus(
                          i,
                          j,
                          "completed"
                        )
                      }
                    >
                      Done
                    </button>

                    {isCreator && (
                      <>
                        <button
                          onClick={() =>
                            moveTaskUp(i, j)
                          }
                        >
                          ⬆ Priority
                        </button>

                        <button
                          onClick={() =>
                            moveTaskDown(
                              i,
                              j
                            )
                          }
                        >
                          ⬇ Priority
                        </button>
                      </>
                    )}

                    <button
                      onClick={() =>
                        deleteTask(i, j)
                      }
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}

              {/* PROJECT FEEDBACK */}
              <div style={styles.feedbackBox}>

                <div
                  style={styles.ratingRow}
                >
                  <span
                    style={
                      styles.ratingLabel
                    }
                  >
                    Rating:
                  </span>

                  <span
                    style={
                      styles.ratingValue
                    }
                  >
                    ⭐ {p.rating || "N/A"}
                  </span>
                </div>

                <h4
                  style={
                    styles.feedbackTitle
                  }
                >
                  Instructor Feedback
                </h4>

                {p.feedback &&
                p.feedback.length > 0 ? (
                  p.feedback.map(
                    (f, index) => (
                      <div
                        key={index}
                        style={
                          styles.feedbackCard
                        }
                      >
                        {f}
                      </div>
                    )
                  )
                ) : (
                  <p
                    style={
                      styles.emptyText
                    }
                  >
                    No feedback yet
                  </p>
                )}
              </div>

              <button
                style={styles.smallBtn}
                onClick={() =>
                  handleEdit(i)
                }
              >
                Edit
              </button>

              <button
                style={styles.smallBtn}
                onClick={() =>
                  handleDelete(i)
                }
              >
                Delete
              </button>

              <button
                style={styles.smallBtn}
                onClick={() => {
                  localStorage.setItem(
                    "selectedProject",
                    JSON.stringify(p)
                  );

                  navigate("/search");
                }}
              >
                Add Collaborators
              </button>
            </div>
          ))
        )}
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <div style={styles.formCard}>

          <h2>
            {editIndex !== null
              ? "Edit Project"
              : "Create Project"}
          </h2>

          {selectedProject !== null && (
            <p>
              <b>Selected:</b>{" "}
              {
                projects[selectedProject]
                  ?.title
              }
            </p>
          )}

          <input
            style={styles.input}
            placeholder="Project Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <select
            style={styles.input}
            value={course}
            onChange={(e) =>
              setCourse(
                Number(e.target.value)
              )
            }
          >
            <option value="">
              Select Course
            </option>

            {(
              JSON.parse(
                localStorage.getItem(
                  "courses"
                )
              ) || []
            ).map((c) => (
              <option
                key={c.id}
                value={c.id}
              >
                {c.name}
              </option>
            ))}
          </select>

          <input
            style={styles.input}
            placeholder="GitHub Link"
            value={github}
            onChange={(e) =>
              setGithub(e.target.value)
            }
          />

          <input
            style={styles.input}
            placeholder="Project Report"
            value={report}
            onChange={(e) =>
              setReport(e.target.value)
            }
          />

          <input
            style={styles.input}
            placeholder="Programming Languages"
            value={languages}
            onChange={(e) =>
              setLanguages(e.target.value)
            }
          />

          <label>
            Upload Demo Video
          </label>

          <input
            type="file"
            accept="video/*"
            onChange={handleVideoUpload}
          />

          <label>Upload Thesis</label>

          <input
            type="file"
            accept=".pdf"
            onChange={handleThesisUpload}
          />

          <button
            style={styles.button}
            onClick={handleSave}
          >
            {editIndex !== null
              ? "Update Project"
              : "Create Project"}
          </button>

          <hr style={{ margin: "30px 0" }} />

          <h3>Add Task</h3>

          <input
            style={styles.input}
            placeholder="Task Title"
            value={taskTitle}
            onChange={(e) =>
              setTaskTitle(e.target.value)
            }
          />

          <input
            style={styles.input}
            placeholder="Description"
            value={taskDesc}
            onChange={(e) =>
              setTaskDesc(e.target.value)
            }
          />

          <input
            style={styles.input}
            placeholder="Assignee"
            value={taskAssignee}
            onChange={(e) =>
              setTaskAssignee(
                e.target.value
              )
            }
          />

          <input
            type="date"
            style={styles.input}
            value={taskDeadline}
            onChange={(e) =>
              setTaskDeadline(
                e.target.value
              )
            }
          />

          <select
            style={styles.input}
            value={taskStatus}
            onChange={(e) =>
              setTaskStatus(
                e.target.value
              )
            }
          >
            <option value="pending">
              Pending
            </option>

            <option value="postponed">
              Postponed
            </option>

            <option value="completed">
              Completed
            </option>
          </select>

          <button
            style={styles.button}
            onClick={addTask}
            disabled={
              selectedProject === null
            }
          >
            Add Task
          </button>

          <button
            style={styles.link}
            onClick={() =>
              navigate("/dashboard")
            }
          >
            Back
          </button>

          <h4>Collaborators</h4>

          {selectedProject !== null &&
          projects[selectedProject]
            ?.collaborators &&
          projects[selectedProject]
            .collaborators.length >
            0 ? (
            projects[
              selectedProject
            ].collaborators.map(
              (c, i) => (
                <p key={i}>
                  • {c.name}
                </p>
              )
            )
          ) : (
            <p>No collaborators</p>
          )}
        </div>
      </div>
    </div>
    
  );
}

export default StudentProjects;

const styles = {
  container: {
    display: "flex",
    height: "100vh"
  },

  left: {
    width: "320px",
    background: "#1e2a38",
    color: "white",
    padding: "20px",
    overflowY: "auto"
  },

  right: {
    flex: 1,
    padding: "40px",
    background: "#f0f2f5",
    overflowY: "auto"
  },

  sideTitle: {
    marginBottom: "20px"
  },
flagBox: {
  marginTop: "12px",
  padding: "12px",
  background: "#451a1a",
  border: "1px solid #7f1d1d",
  borderRadius: "10px"
},

flagTitle: {
  color: "#fca5a5",
  fontWeight: "bold",
  marginBottom: "8px"
},

flagText: {
  color: "#fecaca",
  marginTop: "6px"
},
  formCard: {
    background: "white",
    padding: "30px",
    borderRadius: "18px",
    maxWidth: "750px",
    margin: "0 auto",
    boxShadow:
      "0 8px 25px rgba(0,0,0,0.08)"
  },

  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "10px",
    border: "1px solid #ccc"
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#8b5cf6",
    color: "white",
    border: "none",
    borderRadius: "10px",
    marginTop: "10px",
    cursor: "pointer",
    fontWeight: "600"
  },

  link: {
    marginTop: "10px",
    background: "none",
    border: "none",
    color: "#6a85f1",
    cursor: "pointer"
  },

  card: {
    background: "#2c3e50",
    padding: "16px",
    marginBottom: "15px",
    borderRadius: "14px"
  },

  subCard: {
    background: "#34495e",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "10px"
  },

  smallBtn: {
    marginTop: "8px",
    marginRight: "6px",
    padding: "7px 10px",
    border: "none",
    borderRadius: "7px",
    background: "#8b5cf6",
    color: "white",
    cursor: "pointer"
  },

  sectionTitle: {
    marginTop: "15px"
  },

  visibility: {
    marginTop: "8px",
    marginBottom: "8px"
  },

  courseText: {
    color: "#ddd"
  },

  feedbackBox: {
    marginTop: "18px",
    background: "#223142",
    padding: "14px",
    borderRadius: "12px"
  },

  ratingRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  ratingLabel: {
    fontWeight: "bold"
  },

  ratingValue: {
    color: "#facc15",
    fontWeight: "bold"
  },

  feedbackTitle: {
    marginTop: "14px",
    marginBottom: "10px",
    color: "#c084fc"
  },

  feedbackCard: {
    background: "#34495e",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "8px"
  },

  commentSection: {
    marginTop: "10px",
    background: "#2b3c4f",
    padding: "10px",
    borderRadius: "10px"
  },

  commentCard: {
    background: "#44576b",
    padding: "8px",
    borderRadius: "6px",
    marginTop: "6px"
  },

  emptyText: {
    color: "#ccc",
    fontSize: "14px"
  }
};