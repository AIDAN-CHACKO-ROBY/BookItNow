import { useLocation } from "react-router-dom";

export default function BookingConfirmation() {
  const { state: booking } = useLocation();

  if (!booking) {
    return <h3>Invalid Ticket</h3>;
  }

  // ✅ QR DATA STRING
  const qrData = JSON.stringify({
    id: booking.id,
    type: booking.type,
    title: booking.type === "movie"
      ? booking.movie.title
      : booking.title,
    time: booking.time || booking.date,
    seats: booking.seats || booking.quantity,
  });

  // ✅ GOOGLE QR API
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
    qrData
  )}`;

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2>🎟 Ticket Confirmed</h2>

      <div
        style={{
          border: "2px dashed #333",
          padding: "15px",
          marginTop: "20px",
        }}
      >
        {/* MOVIE TICKET */}
        {booking.type === "movie" && (
          <>
            <p><b>Movie:</b> {booking.movie.title}</p>
            <p><b>Theatre:</b> {booking.theatre}</p>
            <p><b>Show Time:</b> {booking.time}</p>
            <p><b>Seats:</b> {booking.seats.join(", ")}</p>
          </>
        )}

        {/* EVENT TICKET */}
        {booking.type === "event" && (
          <>
            <p><b>Event:</b> {booking.title}</p>
            <p><b>Date:</b> {booking.date}</p>
            <p><b>Tickets:</b> {booking.quantity}</p>
          </>
        )}

        <p><b>Payment Method:</b> {booking.paymentMethod.toUpperCase()}</p>
        <p><b>Status:</b> {booking.paymentStatus}</p>
        <p><b>Booked At:</b> {booking.bookedAt}</p>

        {/* ✅ REAL QR CODE */}
        <div style={{ marginTop: "15px" }}>
          <img src={qrUrl} alt="QR Code" />
          <p style={{ fontSize: "12px" }}>Scan at entry gate</p>
        </div>
      </div>
    </div>
  );
}
