import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { DataContext } from "../context/DataContext";

export default function SeatSelection() {
  const { movieId, theatre, time } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { movies } = useContext(DataContext);

  const movie = movies.find((m) => String(m.id) === String(movieId));

  // ✅ PRICE COMES FROM MovieDetails
  const pricePerSeat = location.state?.price || 0;

  const seats = Array.from({ length: 30 }, (_, i) => i + 1);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [lockedSeats, setLockedSeats] = useState([]);

  const seatKey = `${movieId}-${theatre}-${time}`;

  // 🔒 LOAD LOCKED SEATS
  useEffect(() => {
    const locked =
      JSON.parse(localStorage.getItem("lockedSeats")) || {};
    setLockedSeats(locked[seatKey] || []);
  }, [seatKey]);

  if (!movie) {
    return <h3 style={{ padding: "20px" }}>Movie not found</h3>;
  }

  const toggleSeat = (seat) => {
    if (lockedSeats.includes(seat)) return;

    setSelectedSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : [...prev, seat]
    );
  };

  const totalAmount = selectedSeats.length * pricePerSeat;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{movie.title}</h2>

      <p><b>Theatre:</b> {decodeURIComponent(theatre)}</p>
      <p><b>Show Time:</b> {decodeURIComponent(time)}</p>
      <p><b>Price per seat:</b> ₹{pricePerSeat}</p>

      <h3>Select Seats</h3>

      <div style={{ display: "flex", flexWrap: "wrap", maxWidth: "320px" }}>
        {seats.map((seat) => {
          const isLocked = lockedSeats.includes(seat);
          const isSelected = selectedSeats.includes(seat);

          return (
            <button
              key={seat}
              disabled={isLocked}
              onClick={() => toggleSeat(seat)}
              style={{
                width: "45px",
                margin: "5px",
                padding: "8px",
                background: isLocked
                  ? "#999"
                  : isSelected
                  ? "#e50914"
                  : "#ddd",
                color: isSelected ? "white" : "black",
                border: "none",
                cursor: isLocked ? "not-allowed" : "pointer",
              }}
            >
              {seat}
            </button>
          );
        })}
      </div>

      {selectedSeats.length > 0 && (
        <>
          <p style={{ marginTop: "15px" }}>
            <b>Selected Seats:</b> {selectedSeats.join(", ")}
          </p>
          <p>
            <b>Total:</b> ₹{totalAmount}
          </p>

          <button
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              background: "#e50914",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
            onClick={() =>
              navigate("/payment", {
                state: {
                  type: "movie",
                  movie,
                  theatre,
                  time,
                  seats: selectedSeats,
                  pricePerSeat,
                  total: totalAmount,
                  seatKey,
                },
              })
            }
          >
            Proceed to Payment
          </button>
        </>
      )}
    </div>
  );
}
