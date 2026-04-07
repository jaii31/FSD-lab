function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

  return (
    <section style={styles.container}>
      <h2>Skills</h2>
      <ul style={styles.list}>
        {skills.map((skill, index) => (
          <li key={index} style={styles.item}>{skill}</li>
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
    listStyle: "none",
    padding: 0,
    display: "flex",
    gap: "10px",
    flexWrap: "wrap"
  },
  item: {
    background: "#4facfe",
    color: "white",
    padding: "8px 15px",
    borderRadius: "20px",
    fontSize: "0.9rem"
  }
};

export default Skills;