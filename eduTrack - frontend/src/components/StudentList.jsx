import { useState, useEffect } from "react";

const StudentList = ({ refresh, onEditStudent, onStudentDeleted }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:8080/students")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch students");
        return res.json();
      })
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [refresh]);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    fetch(`http://localhost:8080/students/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to delete student");
        setStudents((prev) => prev.filter((s) => s.id !== id));
        onStudentDeleted();
      })
      .catch((err) => alert(err.message));
  };

  if (loading) return <div style={styles.centered}><p style={styles.msg}>Loading students...</p></div>;
  if (error)   return <div style={styles.centered}><p style={{ ...styles.msg, color: "#ef4444" }}>{error}</p></div>;

  return (
    <div style={styles.wrapper}>

      <div style={styles.header}>
        <h1 style={styles.title}>Students</h1>
        <span style={styles.badge}>{students.length} enrolled</span>
      </div>

      {students.length === 0 ? (
        <div style={styles.empty}>
          <p>No students found. Add one from the Admin page.</p>
        </div>
      ) : (
        <div style={styles.list}>
          {students.map((student) => (
            <div key={student.id} style={styles.card}>

              <div style={styles.avatar}>
                {student.name?.charAt(0).toUpperCase()}
              </div>

              <div style={styles.info}>
                <span style={styles.name}>{student.name}</span>
                <span style={styles.course}>{student.course}</span>
                <span style={styles.email}>{student.email}</span>
              </div>

              <div style={styles.actions}>
                <button
                  style={styles.editBtn}
                  onClick={() => onEditStudent(student)}
                >
                  Edit
                </button>
                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  wrapper: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "48px 30px",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "32px",
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "2.2rem",
    fontWeight: 800,
    color: "#ffffff",
  },
  badge: {
    background: "#1a1f2e",
    border: "1px solid #1e2130",
    color: "#6b7280",
    fontSize: "0.8rem",
    padding: "4px 12px",
    borderRadius: "20px",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  card: {
    backgroundColor: "#13161f",
    border: "1px solid #1e2130",
    borderRadius: "14px",
    padding: "20px 24px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
    transition: "border-color 0.2s",
  },
  avatar: {
    width: "46px",
    height: "46px",
    borderRadius: "12px",
    backgroundColor: "#1a2a4a",
    color: "#4f8ef7",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "1.2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  info: {
    display: "flex",
    flexDirection: "column",
    gap: "3px",
    flex: 1,
  },
  name: {
    color: "#ffffff",
    fontWeight: 600,
    fontSize: "1rem",
  },
  course: {
    color: "#4f8ef7",
    fontSize: "0.82rem",
    fontWeight: 500,
  },
  email: {
    color: "#6b7280",
    fontSize: "0.8rem",
  },
  actions: {
    display: "flex",
    gap: "8px",
    flexShrink: 0,
  },
  editBtn: {
    background: "#1a2a4a",
    border: "1px solid #2a3f6a",
    color: "#4f8ef7",
    padding: "8px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.85rem",
    fontWeight: 500,
    fontFamily: "'DM Sans', sans-serif",
  },
  deleteBtn: {
    background: "#2a1a1a",
    border: "1px solid #4a2020",
    color: "#ef4444",
    padding: "8px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.85rem",
    fontWeight: 500,
    fontFamily: "'DM Sans', sans-serif",
  },
  centered: {
    display: "flex",
    justifyContent: "center",
    padding: "80px 20px",
  },
  msg: {
    color: "#6b7280",
    fontSize: "1rem",
  },
  empty: {
    textAlign: "center",
    padding: "80px 20px",
    color: "#6b7280",
  },
};

export default StudentList;