import { useEffect, useState } from "react";

const AddStudent = ({ onStudentAdded, selectedStudent, onCancel }) => {
  const [student, setStudent] = useState({
    name: "", email: "", phone: "", course: "", address: "",
  });

  
  useEffect(() => {
    if (selectedStudent) {
      setStudent(selectedStudent);
    } else {
      setStudent({ name: "", email: "", phone: "", course: "", address: "" });
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isEdit = selectedStudent !== null;
    const url = isEdit
      ? `http://localhost:8080/students/${student.id}`
      : "http://localhost:8080/students";
    const method = isEdit ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    })
      .then((res) => {
        if (!res.ok) throw new Error(isEdit ? "Failed to update" : "Failed to add");
        alert(isEdit ? "Student updated!" : "Student added!");
        onStudentAdded();
      })
      .catch((err) => alert(err.message));
  };

  const isEdit = selectedStudent !== null;

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>

        <div style={styles.header}>
          <h1 style={styles.title}>
            {isEdit ? "Edit Student" : "Add Student"}
          </h1>
          <p style={styles.subtitle}>
            {isEdit
              ? "Update the student's information below"
              : "Fill in the details to enroll a new student"}
          </p>
        </div>

        <div style={styles.form}>
          {[
            { name: "name",    placeholder: "Full Name",     type: "text",  required: true  },
            { name: "email",   placeholder: "Email Address", type: "email", required: true  },
            { name: "phone",   placeholder: "Phone Number",  type: "text",  required: false },
            { name: "course",  placeholder: "Course",        type: "text",  required: false },
            { name: "address", placeholder: "Address",       type: "text",  required: false },
          ].map((field) => (
            <div key={field.name} style={styles.fieldGroup}>
              <label style={styles.label}>
                {field.placeholder}
                {field.required && <span style={styles.required}> *</span>}
              </label>
              <input
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                value={student[field.name]}
                onChange={handleChange}
                required={field.required}
                style={styles.input}
              />
            </div>
          ))}

          <div style={styles.buttonRow}>
            <button type="button" style={styles.cancelBtn} onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" style={styles.submitBtn} onClick={handleSubmit}>
              {isEdit ? "Update Student" : "Add Student"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "calc(100vh - 70px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
  },
  card: {
    width: "100%",
    maxWidth: "560px",
    backgroundColor: "#13161f",
    border: "1px solid #1e2130",
    borderRadius: "24px",
    padding: "48px 40px",
  },
  header: {
    marginBottom: "36px",
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "2rem",
    fontWeight: 800,
    color: "#ffffff",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    color: "#6b7280",
    fontSize: "0.9rem",
    marginTop: "6px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "7px",
  },
  label: {
    color: "#9ca3af",
    fontSize: "0.82rem",
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.8px",
  },
  required: {
    color: "#4f8ef7",
  },
  input: {
    backgroundColor: "#0f1117",
    border: "1px solid #1e2130",
    borderRadius: "10px",
    padding: "12px 16px",
    color: "#ffffff",
    fontSize: "0.95rem",
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  buttonRow: {
    display: "flex",
    gap: "12px",
    marginTop: "8px",
  },
  cancelBtn: {
    flex: 1,
    padding: "13px",
    background: "transparent",
    border: "1px solid #1e2130",
    borderRadius: "10px",
    color: "#6b7280",
    fontSize: "0.95rem",
    fontFamily: "'DM Sans', sans-serif",
    cursor: "pointer",
    fontWeight: 500,
  },
  submitBtn: {
    flex: 2,
    padding: "13px",
    background: "#4f8ef7",
    border: "none",
    borderRadius: "10px",
    color: "#ffffff",
    fontSize: "0.95rem",
    fontFamily: "'DM Sans', sans-serif",
    cursor: "pointer",
    fontWeight: 600,
  },
};

export default AddStudent;