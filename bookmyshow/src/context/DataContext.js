import { createContext, useState, useEffect } from "react";

export const DataContext = createContext();

export function DataProvider({ children }) {
  // ================= STATES =================
  const [movies, setMovies] = useState(() => {
    const stored = localStorage.getItem("movies");
    return stored ? JSON.parse(stored) : [];
  });

  const [events, setEvents] = useState(() => {
    const stored = localStorage.getItem("events");
    return stored ? JSON.parse(stored) : [];
  });

  const [bookings, setBookings] = useState(() => {
    const stored = localStorage.getItem("bookings");
    return stored ? JSON.parse(stored) : [];
  });

  // ================= SAVE MOVIES =================
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  // ================= SAVE EVENTS =================
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  // ================= SAVE BOOKINGS =================
  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  return (
    <DataContext.Provider
      value={{
        movies,
        setMovies,
        events,
        setEvents,
        bookings,
        setBookings,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
