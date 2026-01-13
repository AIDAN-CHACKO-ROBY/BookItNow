export default function HeroBanner() {
  return (
    <div style={styles.banner}>
      <div style={styles.overlay}>
        <h1>Book Movies & Events</h1>
        <p>Now showing in theatres near you</p>
      </div>
    </div>
  );
}

const styles = {
  banner: {
    height: "280px",
    backgroundImage:
      "url(https://in.bmscdn.com/discovery-catalog/events/et00311705-lpycmkzjfd-landscape.jpg)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: "12px",
    marginBottom: "40px",
    position: "relative",
  },
  overlay: {
    position: "absolute",
    bottom: "20px",
    left: "30px",
    color: "white",
    background: "rgba(0,0,0,0.6)",
    padding: "20px",
    borderRadius: "8px",
  },
};
