import React, { useState, useMemo } from "react";
import { Routes, Route } from "react-router-dom";

import Nav from "./Components/Nav";
import ListMovies from "./Components/ListMovies";
import MovieDetails from "./Components/MovieDetails";
import AddMovie from "./Components/AddMovie";
import Dashboard from "./Components/Dashboard";
import MoviesData from "./Components/MoviesData";
import Search from "./Components/Search";

function App() {
  // ✅ State des films
  const [movies, setMovies] = useState(MoviesData);

  // ✅ Filtres de recherche
  const [searchTitle, setSearchTitle] = useState("");
  const [minRating, setMinRating] = useState(0);

  // ✅ Ajouter un film
  const addMovie = (movie) => {
    const newMovie = { ...movie, id: String(Date.now()) };
    setMovies((prev) => [newMovie, ...prev]);
  };

  // ✅ Filtrage avec useMemo pour optimisation
  const filteredMovies = useMemo(() => {
    const title = searchTitle.trim().toLowerCase();
    return movies.filter((m) => {
      const matchesTitle = m.title.toLowerCase().includes(title);
      const matchesRating = Number(m.rating) >= Number(minRating || 0);
      return matchesTitle && matchesRating;
    });
  }, [movies, searchTitle, minRating]);

  return (
    <div className="app">
      {/* Navbar principale */}
      <Nav />

      {/* Search flottante */}
      <Search
        searchTitle={searchTitle}
        setSearchTitle={setSearchTitle}
        minRating={minRating}
        setMinRating={setMinRating}
      />

      <main className="main-container">
        <Routes>
          <Route path="/" element={<ListMovies movies={filteredMovies} />} />
          <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
          <Route path="/add" element={<AddMovie addMovie={addMovie} />} />
          <Route path="/dashboard" element={<Dashboard movies={movies} />} />

          {/* Page non trouvée */}
          <Route
            path="*"
            element={<h2 style={{ padding: 20 }}>Page non trouvée</h2>}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
