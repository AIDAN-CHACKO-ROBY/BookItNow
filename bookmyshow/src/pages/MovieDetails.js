import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { DataContext } from "../context/DataContext";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies } = useContext(DataContext);

  const movie = movies.find((m) => String(m.id) === String(id));

  const [selectedShow, setSelectedShow] = useState({
    theatre: null,
    time: null,
    price: null,
  });

  if (!movies || movies.length === 0) {
    return <h3 style={{ padding: "20px" }}>Loading movies...</h3>;
  }

  if (!movie) {
    return <h3 style={{ padding: "20px" }}>Movie not found</h3>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{movie.title}</h2>

      <img
        src={movie.imagePath}
        alt={movie.title}
        width="220"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/images/placeholder.png";
        }}
      />

      <p><b>Language:</b> {movie.language}</p>
      <p><b>Genre:</b> {movie.genre}</p>
      <p><b>Rating:</b> {movie.rating}</p>
      <p>{movie.description}</p>

      <h3>Select Theatre</h3>

      {movie.theatres?.map((theatre, index) => (
        <div key={index} style={{ marginBottom: "14px" }}>
          <b>{theatre.name}</b>
          <span style={{ marginLeft: "10px", color: "#555" }}>
            ₹{theatre.price} per ticket
          </span>
          <br />

          {theatre.times.map((time, i) => {
            const isSelected =
              selectedShow.theatre === theatre.name &&
              selectedShow.time === time;

            return (
              <button
                key={i}
                style={{
                  margin: "5px",
                  padding: "6px 12px",
                  background: isSelected ? "#e50914" : "#ddd",
                  color: isSelected ? "white" : "black",
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={() =>
                  setSelectedShow({
                    theatre: theatre.name,
                    time,
                    price: theatre.price,
                  })
                }
              >
                {time}
              </button>
            );
          })}
        </div>
      ))}

      {selectedShow.theatre && selectedShow.time && (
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
            navigate(
              `/seats/${movie.id}/${encodeURIComponent(
                selectedShow.theatre
              )}/${encodeURIComponent(selectedShow.time)}`,
              {
                state: {
                  price: selectedShow.price,
                },
              }
            )
          }
        >
          Book Tickets
        </button>
      )}
    </div>
  );
}
