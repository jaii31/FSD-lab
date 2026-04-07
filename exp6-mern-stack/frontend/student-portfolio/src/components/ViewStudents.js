import { useEffect, useState } from "react";

function ViewStudents() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/student/view")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  return (
    <div style={styles.card}>
      <h2>Students List</h2>

      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        <div style={styles.grid}>
          {students.map((s) => (
            <div key={s._id} style={styles.item}>
              <h3>{s.name}</h3>
              <p>{s.email}</p>
              <p>{s.course}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px"
  },
  item: {
    background: "#f9f9f9",
    padding: "15px",
    borderRadius: "8px"
  }
};

export default ViewStudents;