import React, { useEffect, useMemo, useState } from "react";
import initialMovies from "./data/movies";
import Filter from "./components/Filter";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";

function App() {
  const [movies, setMovies] = useState(() => {
    const savedMovies = localStorage.getItem("movies");
    return savedMovies ? JSON.parse(savedMovies) : initialMovies;
  });

  const [filter, setFilter] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [search, setSearch] = useState("");

  const [newTitle, setNewTitle] = useState("");
  const [newYear, setNewYear] = useState("");
  const [newGenre, setNewGenre] = useState("");
  const [newDescription, setNewDescription] = useState("");

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  const handleToggleWatched = (id) => {
    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );

    setSelectedMovie((prevSelected) =>
      prevSelected && prevSelected.id === id
        ? { ...prevSelected, watched: !prevSelected.watched }
        : prevSelected
    );
  };

  const handleAddMovie = (e) => {
    e.preventDefault();

    if (!newTitle.trim()) return;

    const newMovie = {
      id: Date.now(),
      title: newTitle.trim(),
      watched: false,
      year: newYear || "N/A",
      genre: newGenre || "Unknown",
      description: newDescription || "No description available.",
    };

    setMovies((prevMovies) => [newMovie, ...prevMovies]);

    setNewTitle("");
    setNewYear("");
    setNewGenre("");
    setNewDescription("");
  };

  const filteredMovies = useMemo(() => {
    let result = movies;

    if (filter === "Watched") {
      result = result.filter((movie) => movie.watched);
    } else if (filter === "Unwatched") {
      result = result.filter((movie) => !movie.watched);
    }

    if (search.trim()) {
      result = result.filter((movie) =>
        movie.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    return result;
  }, [movies, filter, search]);

  return (
    <div style={styles.container}>
      <h1>Movie Explorer</h1>

      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      <Filter currentFilter={filter} onChange={setFilter} />

      <form onSubmit={handleAddMovie} style={styles.form}>
        <h2>Add New Movie</h2>

        <input
          type="text"
          placeholder="Movie title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Year"
          value={newYear}
          onChange={(e) => setNewYear(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Genre"
          value={newGenre}
          onChange={(e) => setNewGenre(e.target.value)}
          style={styles.input}
        />

        <textarea
          placeholder="Description"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
          style={{ ...styles.input, minHeight: "80px", resize: "vertical" }}
        />

        <button type="submit" style={styles.button}>
          Add Movie
        </button>
      </form>

      <MovieList
        movies={filteredMovies}
        onToggleWatched={handleToggleWatched}
        onSelect={setSelectedMovie}
        selectedMovie={selectedMovie}
      />

      <MovieDetails movie={selectedMovie} />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "24px",
    fontFamily: "Arial, sans-serif",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    boxSizing: "border-box",
  },
  form: {
    display: "grid",
    gap: "10px",
    marginBottom: "24px",
    padding: "16px",
    border: "1px solid #ddd",
    borderRadius: "10px",
  },
  button: {
    padding: "10px 14px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#222",
    color: "#fff",
  },
};

export default App;