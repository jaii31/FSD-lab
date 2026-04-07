function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>Jai's Portfolio</h1>
      <p style={styles.subtitle}>Computer Engineering Student</p>
    </header>
  );
}

const styles = {
  header: {
    background: "linear-gradient(135deg, #4facfe, #00f2fe)",
    color: "white",
    padding: "40px 20px",
    textAlign: "center",
    borderRadius: "10px",
    marginBottom: "20px"
  },
  title: {
    margin: 0,
    fontSize: "2.5rem"
  },
  subtitle: {
    marginTop: "10px",
    fontSize: "1.2rem",
    opacity: 0.9
  }
};

export default Header;