import { useState, useEffect } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
import CourseList from "./components/CourseList";


const App = () => {
  const [view, setView] = useState("dashboard");
  const [refresh, setRefresh] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [totalStudents, setTotalStudents] = useState(0);
  const [totalCourses, setTotalCourses] = useState(0);
  const [students, setStudents] = useState([]);

 useEffect(() => {
  fetch("http://localhost:8080/students")
    .then((res) => res.json())
    .then((data) => {
      setTotalStudents(data.length);
      setStudents(data);

      const uniqueCourses = new Set(data.map((s) => s.course).filter(Boolean));
      setTotalCourses(uniqueCourses.size);
    })
    .catch(() => {
      setTotalStudents(0);
      setTotalCourses(0);
    });
}, [refresh]);

  const handleStudentSaved = () => {
    setRefresh((prev) => !prev);
    setSelectedStudent(null);
    setView("students"); 
  };

  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setView("admin"); 
  };

  const handleCancel = () => {
    setSelectedStudent(null);
    setView("students");
  };

  return (
    <div style={{ width: "100%", minHeight: "100vh" }}>
      <Navbar currentView={view} onChangeView={setView} />

      <div style={{ paddingTop: "70px" }}>

        {view === "dashboard" && (
         <Dashboard
          totalStudents={totalStudents}
          totalCourses={totalCourses}
        />
        )}

        {view === "students" && (
          <StudentList
            refresh={refresh}
            onEditStudent={handleEditStudent}
            onStudentDeleted={() => setRefresh((prev) => !prev)}
          />
        )}

        {view === "admin" && (
          <AddStudent
            onStudentAdded={handleStudentSaved}
            selectedStudent={selectedStudent}
            onCancel={handleCancel}
          />
        )}

        {view === "courses" && (
       <CourseList students={students} />
       )}


      </div>
    </div>
  );
};

export default App;