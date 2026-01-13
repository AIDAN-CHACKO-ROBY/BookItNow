import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { DataContext } from "../context/DataContext";

export default function EventBooking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events } = useContext(DataContext);

  const event = events.find(e => e.id === Number(id));
  const [tickets, setTickets] = useState(1);

  if (!event) return <h2>Event not found</h2>;

  const total = tickets * event.price;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{event.title}</h2>
      <img src={event.imagePath} width="250" alt="" />

      <p><b>Date:</b> {event.date}</p>
      <p><b>Location:</b> {event.location}</p>
      <p><b>Ticket Price:</b> ₹{event.price}</p>

      <label>Tickets:</label>
      <input
        type="number"
        min="1"
        value={tickets}
        onChange={(e) => setTickets(Number(e.target.value))}
      />

      <p><b>Total:</b> ₹{total}</p>

      <button
        onClick={() =>
          navigate("/payment", {
            state: {
              type: "event",
              title: event.title,
              date: event.date,
              tickets,
              total,
            },
          })
        }
      >
        Proceed to Payment
      </button>
    </div>
  );
}
