function About() {
  return (
    <section style={styles.container}>
      <h2>About Me</h2>
      <p>
        I am a passionate Computer Engineering student interested in web
        development, cloud computing, and building real-world projects.
      </p>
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
  }
};

export default About;