import { useParams, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { DataContext } from "../../context/DataContext";

export default function EditMovie() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies, setMovies } = useContext(DataContext);

  const movie = movies.find(m => String(m.id) === String(id));

  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");
  const [description, setDescription] = useState("");
  const [imagePath, setImagePath] = useState("");

  // 👇 theatre string with price
  const [theatresInput, setTheatresInput] = useState("");

  // ✅ PREFILL MOVIE DATA
  useEffect(() => {
    if (!movie) return;

    setTitle(movie.title || "");
    setLanguage(movie.language || "");
    setGenre(movie.genre || "");
    setRating(movie.rating || "");
    setDescription(movie.description || "");
    setImagePath(movie.imagePath || "");

    if (movie.theatres && movie.theatres.length > 0) {
      const formatted = movie.theatres
        .map(
          t =>
            `${t.name}|${t.price}=${t.times.join(",")}`
        )
        .join(";");

      setTheatresInput(formatted);
    }
  }, [movie]);

  if (!movie) {
    return <h3 style={{ padding: "20px" }}>Movie not found</h3>;
  }

  // ✅ UPDATE MOVIE
  const handleUpdate = () => {
    const updatedMovies = movies.map(m => {
      if (m.id !== movie.id) return m;

      const theatres = theatresInput
        .split(";")
        .filter(Boolean)
        .map(item => {
          const [left, times] = item.split("=");
          const [name, price] = left.split("|");

          return {
            name: name.trim(),
            price: Number(price),
            times: times.split(",").map(t => t.trim()),
          };
        });

      return {
        ...m,
        title,
        language,
        genre,
        rating,
        description,
        imagePath,
        theatres,
      };
    });

    setMovies(updatedMovies);
    alert("Movie updated successfully");
    navigate("/admin");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "520px" }}>
      <h2>Edit Movie</h2>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Title"
      /><br /><br />

      <input
        value={language}
        onChange={e => setLanguage(e.target.value)}
        placeholder="Language"
      /><br /><br />

      <input
        value={genre}
        onChange={e => setGenre(e.target.value)}
        placeholder="Genre"
      /><br /><br />

      <input
        value={rating}
        onChange={e => setRating(e.target.value)}
        placeholder="Rating"
      /><br /><br />

      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Description"
      /><br /><br />

      <input
        value={imagePath}
        onChange={e => setImagePath(e.target.value)}
        placeholder="Image Path"
      /><br /><br />

      <textarea
        rows={4}
        value={theatresInput}
        onChange={e => setTheatresInput(e.target.value)}
        placeholder="PVR|180=10:00,13:00;INOX|220=11:30,18:00"
      /><br /><br />

      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
