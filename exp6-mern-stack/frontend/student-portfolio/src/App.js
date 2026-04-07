import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', course: '' });
  const [editingId, setEditingId] = useState(null);

  const API = "http://localhost:3000/student";

  // Load students
  const getStudents = async () => {
    const res = await fetch(`${API}/view`);
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add student
  const addStudent = async () => {
    await fetch(`${API}/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    setForm({ name: '', email: '', course: '' });
    getStudents();
  };

  // Delete student
  const deleteStudent = async (id) => {
    await fetch(`${API}/delete/${id}`, {
      method: 'DELETE'
    });
    getStudents();
  };

  // Set edit mode
  const editStudent = (student) => {
    setForm(student);
    setEditingId(student._id);
  };

  // Update student
  const updateStudent = async () => {
    await fetch(`${API}/update/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    setForm({ name: '', email: '', course: '' });
    setEditingId(null);
    getStudents();
  };

  return (
    <div className="container">

      <h1 className="title">Student Portfolio (MERN)</h1>

      {/* FORM */}
      <div className="card">
        <h2>{editingId ? "Update Student" : "Add Student"}</h2>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <input
          name="course"
          value={form.course}
          onChange={handleChange}
          placeholder="Course"
        />

        {editingId ? (
          <button onClick={updateStudent}>Update Student</button>
        ) : (
          <button onClick={addStudent}>Add Student</button>
        )}
      </div>

      {/* LIST */}
      <div className="card">
        <h2>Students List</h2>

        {students.map((s) => (
          <div className="student-card" key={s._id}>
            <h3>{s.name}</h3>
            <p>{s.email}</p>
            <p>{s.course}</p>

            <div className="btn-group">
              <button className="edit" onClick={() => editStudent(s)}>Edit</button>
              <button className="delete" onClick={() => deleteStudent(s._id)}>Delete</button>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default App;