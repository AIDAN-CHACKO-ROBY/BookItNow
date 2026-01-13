import { useLocation, useNavigate } from "react-router-dom";

export default function Ticket() {
  const navigate = useNavigate();
  const { state: booking } = useLocation();

  if (!booking) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h3>No ticket found</h3>
        <button onClick={() => navigate("/home")}>Go Home</button>
      </div>
    );
  }

  // Create QR data dynamically
  const qrData = encodeURIComponent(
    `Movie: ${booking.movie?.title}
Theatre: ${booking.theatre}
Time: ${booking.time}
Seats: ${booking.seats?.join(", ")}
Booked At: ${booking.bookedAt}`
  );

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "420px",
        margin: "40px auto",
        border: "2px dashed #e50914",
        borderRadius: "10px",
        background: "#fff",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        🎟 Ticket Confirmed
      </h2>

      <p><b>Movie:</b> {booking.movie?.title}</p>
      <p><b>Theatre:</b> {booking.theatre}</p>
      <p><b>Show Time:</b> {booking.time}</p>
      <p><b>Seats:</b> {booking.seats.join(", ")}</p>
      <p><b>Payment Method:</b> {booking.paymentMethod}</p>
      <p><b>Status:</b> Paid</p>
      <p><b>Booked At:</b> {booking.bookedAt}</p>

      {/* QR CODE */}
      <div
        style={{
          marginTop: "20px",
          padding: "15px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          textAlign: "center",
        }}
      >
        <p style={{ marginBottom: "10px", fontWeight: "500" }}>
          Scan at entry gate
        </p>

        <img
          src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrData}`}
          alt="QR Code"
        />
      </div>

      <button
        onClick={() => navigate("/home")}
        style={{
          marginTop: "25px",
          width: "100%",
          padding: "12px",
          background: "#e50914",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Back to Home
      </button>
    </div>
  );
}
