function ProjectView() {
  const project = JSON.parse(localStorage.getItem("selectedProject"));

  if (!project) return <h2>No project selected</h2>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>{project.title}</h2>
      <p><b>Course:</b> {project.course}</p>
      <p><b>GitHub:</b> {project.github}</p>
      <p><b>Languages:</b> {project.languages}</p>
    </div>
  );
}

export default ProjectView;