// App.js
import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Dream inside a dream",
      posterURL: "https://m.media-amazon.com/images/I/51zUbui+gbL.jpg",
      rating: 5,
    },
    {
      title: "Interstellar",
      description: "Space exploration",
      posterURL: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNzUkDsWfGRL5i1P7MDVjMeiIpXwXJUjPGLA&s",
      rating: 4,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [rateFilter, setRateFilter] = useState(0);

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= rateFilter
  );

  const addMovie = () => {
    setMovies([
      ...movies,
      {
        title: "New Movie",
        description: "Description",
        posterURL: "https://via.placeholder.com/200",
        rating: 3,
      },
    ]);
  };

  return (
    <div>
      <h1>🎬 Movie App</h1>

      <Filter
        setTitleFilter={setTitleFilter}
        setRateFilter={setRateFilter}
      />

      <button onClick={addMovie}>Add Movie</button>

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
