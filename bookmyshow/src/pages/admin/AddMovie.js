import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DataContext } from "../../context/DataContext";

export default function AddMovie() {
  const {  setMovies } = useContext(DataContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");
  const [description, setDescription] = useState("");
  const [imagePath, setImagePath] = useState("");
  const [theatresInput, setTheatresInput] = useState("");

  const handleAdd = () => {
    if (!title || !language || !genre || !rating || !imagePath) {
      alert("Please fill all required fields");
      return;
    }

    // ✅ PARSE THEATRES SAFELY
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


    const newMovie = {
      id: Date.now(),
      title,
      language,
      genre,
      rating,
      description,
      imagePath,
      theatres,
    };

    // ✅ FUNCTIONAL UPDATE (VERY IMPORTANT)
    setMovies(prevMovies => [...prevMovies, newMovie]);

    alert("Movie added successfully");
    navigate("/");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px" }}>
      <h2>Add Movie</h2>

      <input
        placeholder="Movie Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      /><br /><br />

      <input
        placeholder="Language"
        value={language}
        onChange={e => setLanguage(e.target.value)}
      /><br /><br />

      <input
        placeholder="Genre"
        value={genre}
        onChange={e => setGenre(e.target.value)}
      /><br /><br />

      <input
        placeholder="Rating (eg: 8.5)"
        value={rating}
        onChange={e => setRating(e.target.value)}
      /><br /><br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      /><br /><br />

      <input
        placeholder="/images/kanthara.jpg"
        value={imagePath}
        onChange={e => setImagePath(e.target.value)}
      /><br /><br />

      <textarea
        placeholder="Theatres format:
PVR=10:00,12:00,4:00;PAN=11:30,2:20,6:45"
        value={theatresInput}
        onChange={e => setTheatresInput(e.target.value)}
        rows={4}
      /><br /><br />

      <button onClick={handleAdd}>Add Movie</button>
    </div>
  );
}
