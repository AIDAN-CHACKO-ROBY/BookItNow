import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../context/DataContext";

import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const { movies, events } = useContext(DataContext);

  return (
    <div className="home-container">
      {/* BANNER */}
      <div className="home-banner">
        <p>Book Movies, Events & Shows</p>
      </div>

      {/* MOVIES */}
      <section className="section">
        <h2>Recommended Movies</h2>

        <div className="card-row">
          {movies.length === 0 && <p>No movies available</p>}

          {movies.map((movie) => (
            <div
              key={movie.id}
              className="card"
              onClick={() => navigate(`/movie/${movie.id}`)}
            >
              <img
                src={movie.imagePath}
                alt={movie.title}
                onError={(e) => {
                  e.target.src = "/images/placeholder.png";
                }}
              />
              <h4>{movie.title}</h4>
              <p>{movie.language}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section className="section">
        <h2>Upcoming Events</h2>

        <div className="card-row">
          {events.length === 0 && <p>No events available</p>}

          {events.map((event) => (
            <div
              key={event.id}
              className="card"
              onClick={() => navigate(`/event/${event.id}`)}
            >
              <img
                src={event.imagePath}
                alt={event.title}
                onError={(e) => {
                  e.target.src = "/images/placeholder.png";
                }}
              />
              <h4>{event.title}</h4>
              <p>{event.date}</p>
              <small>{event.location}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
