import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      {/* HERO SECTION */}
      <div style={styles.hero}>
        <h1 style={styles.title}>
          🎬 BookItNow
        </h1>
        <p style={styles.subtitle}>
          Book Movies, Events & Live Shows Seamlessly
        </p>

        <div style={styles.actions}>
          <button
            onClick={() => navigate("/login")}
            style={styles.primaryBtn}
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            style={styles.secondaryBtn}
          >
            Register
          </button>
        </div>
      </div>

      {/* FEATURES */}
      <div style={styles.features}>
        <div style={styles.card}>
          🎥
          <h3>Movies</h3>
          <p>Choose theatres, show timings & seats easily.</p>
        </div>

        <div style={styles.card}>
          🎶
          <h3>Events</h3>
          <p>Book concerts, festivals & live performances.</p>
        </div>

        <div style={styles.card}>
          💳
          <h3>Secure Payments</h3>
          <p>UPI, Card payments & instant ticket confirmation.</p>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    background: "#ffffff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },

  hero: {
    textAlign: "center",
    marginBottom: "60px",
  },

  title: {
    fontSize: "48px",
    fontWeight: "700",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "18px",
    color: "#555",
  },

  actions: {
    marginTop: "30px",
  },

  primaryBtn: {
    padding: "14px 36px",
    fontSize: "16px",
    background: "#e50914",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginRight: "10px",
  },

  secondaryBtn: {
    padding: "14px 36px",
    fontSize: "16px",
    background: "white",
    color: "#e50914",
    border: "2px solid #e50914",
    borderRadius: "4px",
    cursor: "pointer",
  },

  features: {
    display: "flex",
    gap: "30px",
    maxWidth: "900px",
    width: "100%",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  card: {
    width: "220px",
    padding: "20px",
    textAlign: "center",
    border: "1px solid #eee",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
};
