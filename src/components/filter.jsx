import React from "react";

function Filter({ currentFilter, onChange }) {
  const filters = ["All", "Watched", "Unwatched"];

  return (
    <div style={styles.container}>
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          style={{
            ...styles.button,
            ...(currentFilter === filter ? styles.activeButton : {}),
          }}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  button: {
    padding: "10px 14px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#222",
    color: "#fff",
  },
  activeButton: {
    backgroundColor: "#0d6efd",
  },
};

export default Filter;