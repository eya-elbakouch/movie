import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "A thief who steals secrets through dreams.",
      posterURL:
        "https://m.media-amazon.com/images/I/51zUbui+gbL.jpg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      id: 2,
      title: "Interstellar",
      description: "A team travels through a wormhole in space.",
      posterURL:
        "https://m.media-amazon.com/images/I/71n58ZsH2hL.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
    },
  ]);

  // ✅ Définition de la fonction addMovie pour utiliser setMovies
  const addMovie = () => {
    const newMovie = {
      id: movies.length + 1,
      title: "New Movie",
      description: "New movie description",
      posterURL: "https://via.placeholder.com/200",
      rating: 3,
      trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    };
    setMovies([...movies, newMovie]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎬 Movie App</h1>
      <button onClick={addMovie}>Add Movie</button>

      <Routes>
        <Route path="/" element={<MovieList movies={movies} />} />
        <Route
          path="/movie/:id"
          element={<MovieDetails movies={movies} />}
        />
      </Routes>
    </div>
  );
}

export default App;
