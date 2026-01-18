import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none" }}>
      <div
        style={{
          border: "1px solid #ccc",
          width: "200px",
          padding: "10px",
          cursor: "pointer",
        }}
      >
        <img
          src={movie.posterURL}
          alt={movie.title}
          width="100%"
        />
        <h3>{movie.title}</h3>
        <p>⭐ {movie.rating}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
