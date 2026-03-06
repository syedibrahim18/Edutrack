

const Dashboard = ({ totalStudents, totalCourses }) => {
  const cards = [
    { label: "Total Students", value: totalStudents, type: "number" },
    { label: "Active Courses", value: totalCourses,  type: "number" },
    { label: "System Status",  value: "Online",      type: "status"  },
  ];

  return (
    <div style={styles.wrapper}>
    <div style={styles.content}>
        <div style={styles.header}>
          <h1 style={styles.title}>Overview</h1>
          <p style={styles.subtitle}>Your institution at a glance</p>
        </div>

        <div style={styles.grid}>
          {cards.map((card, i) => (
            <div key={i} style={styles.card}>
              <span style={styles.cardLabel}>{card.label}</span>
              <span style={{
                ...styles.cardValue,
                ...(card.type === "status" ? styles.statusValue : {}),
              }}>
                {card.value}
              </span>
              {card.type === "status" && <span style={styles.statusDot} />}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "calc(100vh - 70px)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 30px",
    gap: "48px",
  },
content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "48px",
    width: "100%",
  },
  header: {
    textAlign: "center",
  },
  title: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "3rem",
    fontWeight: 800,
    color: "#ffffff",
    letterSpacing: "-1px",
  },
  subtitle: {
    color: "#6b7280",
    fontSize: "1rem",
    marginTop: "8px",
  },
  grid: {
    display: "flex",
    gap: "24px",
    flexWrap: "wrap",
    justifyContent: "center",
  },

card: {
    width: "300px",
    height: "280px",
    backgroundColor: "#13161f",
    border: "1px solid #1e2130",
    borderRadius: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",   
    gap: "12px",
    padding: "32px",
  },
  cardLabel: {
    fontSize: "0.85rem",
    color: "#6b7280",
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "1.5px",
  },
  cardValue: {
    fontSize: "3.5rem",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    color: "#ffffff",
  },
  statusValue: {
    fontSize: "2rem",
    color: "#22c55e",
  },
  statusDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    backgroundColor: "#22c55e",
    boxShadow: "0 0 10px #22c55e",
  },
};

export default Dashboard;
