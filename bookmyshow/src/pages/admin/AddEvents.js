import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../../context/DataContext";

export default function AddEvent() {
  const { events, setEvents } = useContext(DataContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [imagePath, setImagePath] = useState("");

  const handleAdd = () => {
    if (!title || !date || !price) {
      alert("Fill all required fields");
      return;
    }

    setEvents([
      ...events,
      {
        id: Date.now(),
        title,
        date,
        location,
        price: Number(price),
        imagePath,
      },
    ]);

    alert("Event added");
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Event</h2>

      <input placeholder="Event Title" value={title} onChange={e => setTitle(e.target.value)} /><br /><br />
      <input placeholder="Date" value={date} onChange={e => setDate(e.target.value)} /><br /><br />
      <input placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} /><br /><br />
      <input placeholder="Ticket Price" type="number" value={price} onChange={e => setPrice(e.target.value)} /><br /><br />
      <input placeholder="/images/sunburn.jpg" value={imagePath} onChange={e => setImagePath(e.target.value)} /><br /><br />

      <button onClick={handleAdd}>Add Event</button>
    </div>
  );
}
