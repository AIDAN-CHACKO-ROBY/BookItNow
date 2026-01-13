import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { DataContext } from "../context/DataContext";

export default function Navbar({ userRole, setUserRole }) {
  const navigate = useNavigate();
  const { movies, events } = useContext(DataContext);

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const logout = () => {
    setUserRole(null);
    navigate("/");
  };

  const handleLogoClick = () => {
    if (userRole === "admin") navigate("/admin");
    else if (userRole === "user") navigate("/home");
    else navigate("/");
  };

  const movieResults = movies.filter(m =>
    m.title.toLowerCase().includes(query.toLowerCase())
  );

  const eventResults = events.filter(e =>
    e.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <nav style={styles.nav}>
      {/* LOGO */}
      <h2 style={styles.logo} onClick={handleLogoClick}>
        BookItNow
      </h2>

      {/* SEARCH */}
      {userRole === "user" && (
        <div style={styles.searchBox}>
          <input
            type="text"
            placeholder="Search movies or events"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            style={styles.searchInput}
          />

          {open && query && (
            <div style={styles.dropdown}>
              {movieResults.map(movie => (
                <div
                  key={movie.id}
                  style={styles.item}
                  onClick={() => {
                    navigate(`/movie/${movie.id}`);
                    setQuery("");
                    setOpen(false);
                  }}
                >
                  🎬 {movie.title}
                </div>
              ))}

              {eventResults.map(event => (
                <div
                  key={event.id}
                  style={styles.item}
                  onClick={() => {
                    navigate(`/event/${event.id}`);
                    setQuery("");
                    setOpen(false);
                  }}
                >
                  🎉 {event.title}
                </div>
              ))}

              {movieResults.length === 0 && eventResults.length === 0 && (
                <div style={styles.noResult}>No results found</div>
              )}
            </div>
          )}
        </div>
      )}

      {/* LINKS */}
      <div style={styles.links}>
        {userRole === "user" && (
          <>
            <Link to="/bookings" style={styles.link}>
              My Bookings
            </Link>
            <button onClick={logout} style={styles.logout}>
              Logout
            </button>
          </>
        )}

        {userRole === "admin" && (
          <>
            <Link to="/admin" style={styles.link}>
              Admin Panel
            </Link>
            <button onClick={logout} style={styles.logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

/* ===== STYLES ===== */

const styles = {
  nav: {
    background: "#e50914",
    color: "white",
    padding: "12px 30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
  },
  logo: {
    cursor: "pointer",
  },
  searchBox: {
    position: "relative",
    width: "300px",
  },
  searchInput: {
    width: "100%",
    padding: "8px 12px",
    borderRadius: "4px",
    border: "none",
    outline: "none",
  },
  dropdown: {
    position: "absolute",
    top: "38px",
    left: 0,
    right: 0,
    background: "#fff",
    color: "#000",
    borderRadius: "4px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    zIndex: 1000,
  },
  item: {
    padding: "8px 12px",
    cursor: "pointer",
    borderBottom: "1px solid #eee",
  },
  noResult: {
    padding: "8px 12px",
    color: "#777",
  },
  links: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
  },
  logout: {
    background: "white",
    color: "#e50914",
    border: "none",
    padding: "6px 12px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
