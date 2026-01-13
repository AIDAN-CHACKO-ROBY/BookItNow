import { createContext, useState, useEffect } from "react";

export const EventContext = createContext();

const defaultEvents = [
  {
    id: 1,
    title: "Coldplay Concert",
    img: "https://upload.wikimedia.org/wikipedia/en/3/3f/Coldplay_Music_of_the_Spheres_Tour_poster.jpg",
  },
  {
    id: 2,
    title: "IPL Final",
    img: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d",
  },
];

export function EventProvider({ children }) {
  const [events, setEvents] = useState(() => {
    const stored = localStorage.getItem("events");
    return stored ? JSON.parse(stored) : defaultEvents;
  });

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  return (
    <EventContext.Provider value={{ events, setEvents }}>
      {children}
    </EventContext.Provider>
  );
}
