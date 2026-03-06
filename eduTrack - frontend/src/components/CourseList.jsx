const CourseList = ({ students }) => {


  const courseMap = {};
  students.forEach((student) => {
    if (!student.course) return;
    if (!courseMap[student.course]) {
      courseMap[student.course] = 0;
    }
    courseMap[student.course]++;
  });

  const courses = Object.entries(courseMap).map(([name, count]) => ({
    name,
    count,
  }));

  return (
    <div style={styles.wrapper}>

      <div style={styles.header}>
        <h1 style={styles.title}>Courses</h1>
        <span style={styles.badge}>{courses.length} active</span>
      </div>

      {courses.length === 0 ? (
        <div style={styles.empty}>
          <p>No courses found. Add students with courses first.</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {courses.map((course, i) => (
            <div key={i} style={styles.card}>

              
              <div style={{
                ...styles.accentBar,
                backgroundColor: COLORS[i % COLORS.length],
              }} />

              <div style={styles.cardBody}>
                <span style={{
                  ...styles.initial,
                  color: COLORS[i % COLORS.length],
                  backgroundColor: COLORS[i % COLORS.length] + "20",
                }}>
                  {course.name.charAt(0).toUpperCase()}
                </span>

                <h2 style={styles.courseName}>{course.name}</h2>

                <div style={styles.divider} />

                <div style={styles.statRow}>
                  <span style={styles.statLabel}>Enrolled Students</span>
                  <span style={{
                    ...styles.statValue,
                    color: COLORS[i % COLORS.length],
                  }}>
                    {course.count}
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


const COLORS = [
  "#4f8ef7",  
  "#22c55e",  
  "#f59e0b",  
  "#ec4899",  
  "#a78bfa",  
  "#14b8a6",  
  "#f97316",  
  "#06b6d4",  
];

const styles = {
  wrapper: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "48px 30px",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "40px",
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
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#13161f",
    border: "1px solid #1e2130",
    borderRadius: "16px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    transition: "border-color 0.2s, transform 0.2s",
    cursor: "default",
  },
  accentBar: {
    height: "4px",
    width: "100%",
  },
  cardBody: {
    padding: "28px 24px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  initial: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.4rem",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
  },
  courseName: {
    color: "#ffffff",
    fontSize: "1.1rem",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    margin: 0,
  },
  divider: {
    height: "1px",
    backgroundColor: "#1e2130",
    width: "100%",
  },
  statRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statLabel: {
    color: "#6b7280",
    fontSize: "0.82rem",
    textTransform: "uppercase",
    letterSpacing: "1px",
    fontWeight: 500,
  },
  statValue: {
    fontSize: "1.8rem",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
  },
  empty: {
    textAlign: "center",
    padding: "80px 20px",
    color: "#6b7280",
  },
};

export default CourseList;