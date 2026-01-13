import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { DataContext } from "../../context/DataContext";

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, setEvents } = useContext(DataContext);

  const event = events.find(e => String(e.id) === String(id));

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [imagePath, setImagePath] = useState("");
  const [price, setPrice] = useState("");

  // ✅ PREFILL EVENT DATA
  useEffect(() => {
    if (event) {
      setTitle(event.title || "");
      setDate(event.date || "");
      setLocation(event.location || "");
      setImagePath(event.imagePath || "");
      setPrice(event.price || "");
    }
  }, [event]);

  if (!event) {
    return <h3 style={{ padding: "20px" }}>Event not found</h3>;
  }

  const handleUpdate = () => {
    const updatedEvents = events.map(e =>
      e.id === event.id
        ? {
            ...e,
            title,
            date,
            location,
            imagePath,
            price,
          }
        : e
    );

    setEvents(updatedEvents);
    alert("Event updated successfully");
    navigate("/admin");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2>Edit Event</h2>

      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" /><br /><br />
      <input value={date} onChange={e => setDate(e.target.value)} placeholder="Date" /><br /><br />
      <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Location" /><br /><br />
      <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Ticket Price" /><br /><br />
      <input value={imagePath} onChange={e => setImagePath(e.target.value)} placeholder="Image Path" /><br /><br />

      <button onClick={handleUpdate}>Update Event</button>
    </div>
  );
}
