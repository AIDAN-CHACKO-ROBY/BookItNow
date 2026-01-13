import { useEffect, useState } from "react";

export default function BookingHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(stored);
  }, []);

  if (bookings.length === 0) {
    return <h2 style={{ padding: "20px" }}>No bookings yet</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Bookings</h2>

      {bookings.map((b) => (
        <div
          key={b.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          {/* ✅ EVENT BOOKING */}
          {b.type === "event" && (
            <>
              <h3>🎵 Event: {b.title}</h3>
              <p>Date: {b.date}</p>
              <p>Status: Confirmed</p>
            </>
          )}

          {/* ✅ MOVIE BOOKING */}
          {b.movie && (
            <>
              <h3>🎬 Movie: {b.movie.title}</h3>
              <p>Theatre: {b.theatre}</p>
              <p>Show Time: {b.time}</p>
              <p>Seats: {b.seats.join(", ")}</p>
              <p>Total: ₹{b.total}</p>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
