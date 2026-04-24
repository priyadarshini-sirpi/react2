import React from "react";
import MovieCard from "./moviecard";

function MovieList({ movies, onToggleWatched, onSelect, selectedMovie }) {
  if (movies.length === 0) {
    return <p>No movies found.</p>;
  }

  return (
    <div style={styles.grid}>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleWatched={onToggleWatched}
          onSelect={onSelect}
          isSelected={selectedMovie?.id === movie.id}
        />
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
    marginBottom: "24px",
  },
};

export default MovieList;