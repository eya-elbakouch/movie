import React from "react";
import { useParams, Link } from "react-router-dom";

const MovieDetails = ({ movies }) => {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id));

  return (
    <div style={{ padding: "20px" }}>
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>

      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title="Movie Trailer"
        allowFullScreen
      ></iframe>

      <br /><br />
      <Link to="/">⬅ Back to Home</Link>
    </div>
  );
};

export default MovieDetails;
