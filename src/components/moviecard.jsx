import React from "react";

function MovieCard({ movie, onToggleWatched, onSelect, isSelected }) {
  return (
    <div
      style={{
        ...styles.card,
        ...(isSelected ? styles.selectedCard : {}),
      }}
    >
      <h3>{movie.title}</h3>
      <p>
        <strong>Status:</strong> {movie.watched ? "Watched" : "Unwatched"}
      </p>
      <p>
        <strong>Year:</strong> {movie.year}
      </p>
      <p>
        <strong>Genre:</strong> {movie.genre}
      </p>

      <div style={styles.buttonGroup}>
        <button style={styles.button} onClick={() => onToggleWatched(movie.id)}>
          Mark as {movie.watched ? "Unwatched" : "Watched"}
        </button>

        <button style={styles.button} onClick={() => onSelect(movie)}>
          Show Details
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "16px",
    backgroundColor: "#fafafa",
  },
  selectedCard: {
    border: "2px solid #0d6efd",
  },
  buttonGroup: {
    display: "flex",
    gap: "8px",
    marginTop: "12px",
    flexWrap: "wrap",
  },
  button: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#222",
    color: "#fff",
  },
};

export default MovieCard;