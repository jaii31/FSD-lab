function Projects() {
  const projects = [
    "Student Portfolio UI",
    "Vehicle Monitoring System",
    "IP Management System"
  ];

  return (
    <section style={styles.container}>
      <h2>Projects</h2>
      <ul style={styles.list}>
        {projects.map((project, index) => (
          <li key={index} style={styles.item}>{project}</li>
        ))}
      </ul>
    </section>
  );
}

const styles = {
  container: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    marginBottom: "20px"
  },
  list: {
    paddingLeft: "20px"
  },
  item: {
    marginBottom: "8px"
  }
};

export default Projects;