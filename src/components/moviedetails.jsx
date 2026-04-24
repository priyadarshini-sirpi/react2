import React from "react";

function MovieDetails({ movie }) {
  if (!movie) {
    return (
      <div style={styles.box}>
        <h2>Movie Details</h2>
        <p>Select a movie to see details.</p>
      </div>
    );
  }

  return (
    <div style={styles.box}>
      <h2>{movie.title}</h2>
      <p>
        <strong>Status:</strong> {movie.watched ? "Watched" : "Unwatched"}
      </p>
      <p>
        <strong>Year:</strong> {movie.year}
      </p>
      <p>
        <strong>Genre:</strong> {movie.genre}
      </p>
      <p>
        <strong>Description:</strong> {movie.description}
      </p>
    </div>
  );
}

const styles = {
  box: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "16px",
    backgroundColor: "#f5f7fb",
    marginTop: "20px",
  },
};

export default MovieDetails;