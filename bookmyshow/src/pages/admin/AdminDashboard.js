import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../../context/DataContext";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { movies, setMovies, events, setEvents } = useContext(DataContext);

  // ===== DELETE MOVIE =====
  const deleteMovie = (id) => {
    const updatedMovies = movies.filter((movie) => movie.id !== id);
    setMovies(updatedMovies);
  };

  // ===== DELETE EVENT =====
  const deleteEvent = (id) => {
    const updatedEvents = events.filter((event) => event.id !== id);
    setEvents(updatedEvents);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => navigate("/admin/add")}>
          + Add New Movie
        </button>

        <button
          style={{ marginLeft: "10px" }}
          onClick={() => navigate("/admin/add-event")}
        >
          + Add New Event
        </button>
      </div>

      <hr />

      {/* ===== MOVIES ===== */}
      <h3>Movies</h3>
      {movies.map((movie) => (
        <div key={movie.id} style={box}>
          <img src={movie.imagePath} width="70" alt="" />
          <div style={{ flex: 1 }}>
            <strong>{movie.title}</strong>
            <div>{movie.language} | {movie.genre}</div>
          </div>

          <button onClick={() => navigate(`/admin/edit/${movie.id}`)}>
            Edit
          </button>

          <button style={{ color: "red" }} onClick={() => deleteMovie(movie.id)}>
            Delete
          </button>
        </div>
      ))}

      <hr />

      {/* ===== EVENTS ===== */}
      <h3>Events</h3>
      {events.map((event) => (
        <div key={event.id} style={box}>
          <img src={event.imagePath} width="70" alt="" />
          <div style={{ flex: 1 }}>
            <strong>{event.title}</strong>
            <div>{event.date} | {event.location}</div>
          </div>

          {/* ✅ NEW EDIT BUTTON (ONLY ADDITION) */}
          <button onClick={() => navigate(`/admin/edit-event/${event.id}`)}>
            Edit
          </button>

          <button style={{ color: "red" }} onClick={() => deleteEvent(event.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

const box = {
  display: "flex",
  alignItems: "center",
  gap: "20px",
  marginBottom: "12px",
  background: "#f7f7f7",
  padding: "10px",
  borderRadius: "6px",
};
