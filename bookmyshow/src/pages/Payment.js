import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Payment() {
  const navigate = useNavigate();
  const { state: booking } = useLocation();

  const [method, setMethod] = useState("");
  const [upiId, setUpiId] = useState("");
  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvv: "",
  });

  if (!booking) {
    return <h3 style={{ padding: "20px" }}>Invalid Payment Access</h3>;
  }

  const validatePayment = () => {
    if (method === "upi" && !upiId) {
      alert("Enter UPI ID");
      return false;
    }

    if (
      method === "card" &&
      (!card.number || !card.expiry || !card.cvv)
    ) {
      alert("Fill all card details");
      return false;
    }

    return true;
  };

  const handlePayment = () => {
    if (!validatePayment()) return;

    // 💾 SAVE BOOKING
    const previousBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    const newBooking = {
      id: Date.now(),
      ...booking,
      paymentMethod: method,
      paymentStatus: "Paid",
      bookedAt: new Date().toLocaleString(),
    };

    localStorage.setItem(
      "bookings",
      JSON.stringify([...previousBookings, newBooking])
    );

    // 🔒 LOCK SEATS PER SHOW
    if (booking.type === "movie") {
      const locked =
        JSON.parse(localStorage.getItem("lockedSeats")) || {};

      locked[booking.seatKey] = [
        ...(locked[booking.seatKey] || []),
        ...booking.seats,
      ];

      localStorage.setItem("lockedSeats", JSON.stringify(locked));
    }

    navigate("/confirm", { state: newBooking });
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2>Payment</h2>

      {booking.type === "movie" && (
        <>
          <p><b>Movie:</b> {booking.movie.title}</p>
          <p><b>Theatre:</b> {booking.theatre}</p>
          <p><b>Show Time:</b> {booking.time}</p>
          <p><b>Seats:</b> {booking.seats.join(", ")}</p>
          <p><b>Total:</b> ₹{booking.total}</p>
        </>
      )}

      <hr />

      <h3>Select Payment Method</h3>

      <label>
        <input
          type="radio"
          name="payment"
          value="upi"
          onChange={() => setMethod("upi")}
        />{" "}
        UPI
      </label>

      <br />

      <label>
        <input
          type="radio"
          name="payment"
          value="card"
          onChange={() => setMethod("card")}
        />{" "}
        Debit / Credit Card
      </label>

      {method === "upi" && (
        <div style={{ marginTop: "10px" }}>
          <input
            placeholder="Enter UPI ID"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
          />
        </div>
      )}

      {method === "card" && (
        <div style={{ marginTop: "10px" }}>
          <input
            placeholder="Card Number"
            value={card.number}
            onChange={(e) =>
              setCard({ ...card, number: e.target.value })
            }
          />
          <br /><br />
          <input
            placeholder="Expiry (MM/YY)"
            value={card.expiry}
            onChange={(e) =>
              setCard({ ...card, expiry: e.target.value })
            }
          />
          <br /><br />
          <input
            placeholder="CVV"
            type="password"
            value={card.cvv}
            onChange={(e) =>
              setCard({ ...card, cvv: e.target.value })
            }
          />
        </div>
      )}

      <br />

      <button
        onClick={handlePayment}
        style={{
          padding: "12px 30px",
          background: "#e50914",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Pay Now
      </button>
    </div>
  );
}
