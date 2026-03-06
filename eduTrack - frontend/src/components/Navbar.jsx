const Navbar = ({ currentView, onChangeView }) => {
  const links = ["dashboard", "students", "courses", "admin"];

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>

        <h2 style={styles.logo}>
          Edu<span style={styles.logoAccent}>Track</span>
        </h2>

        <div style={styles.links}>
          {links.map((link) => (
            <button
              key={link}
              style={{
                ...styles.link,
                ...(currentView === link ? styles.activeLink : {}),
              }}
              onClick={() => onChangeView(link)}
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
              {currentView === link && <span style={styles.activeDot} />}
            </button>
          ))}
        </div>

      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    width: "100vw",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    background: "linear-gradient(135deg, #0a0c12 0%, #0d1b3e 50%, #0a0c12 100%)",
    borderBottom: "1px solid #1a3a6e",
    boxShadow: "0 2px 30px rgba(0, 85, 255, 0.4)",
    height: "70px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  container: {
    width: "100%",
    maxWidth: "1400px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 30px",
    height: "100%",
    boxSizing: "border-box",
  },
  logo: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1.5rem",
    fontWeight: 800,
    letterSpacing: "-0.5px",
  },
  logoAccent: {
    color: "#4f8ef7",
  },
  links: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
  },
  link: {
    background: "transparent",
    border: "none",
    color: "#9ca3af",
    fontSize: "15px",
    cursor: "pointer",
    padding: "8px 18px",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    borderRadius: "8px",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "4px",
    transition: "color 0.2s ease, background 0.2s ease",
  },
  activeLink: {
    color: "#ffffff",
    background: "#1a1f2e",
  },
  activeDot: {
    width: "4px",
    height: "4px",
    borderRadius: "50%",
    backgroundColor: "#4f8ef7",
    display: "block",
  },
};

export default Navbar;