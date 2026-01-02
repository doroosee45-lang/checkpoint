import React from "react";
import MovieCard from "./MovieCard";
import "./MovieCard.css";

const MoviesList = ({ movies }) => {
  return (
    <section className="movies-section">
      <h2 className="movies-title">🎬 Nos listes de films</h2>

      <div className="movies-grid">
        {movies.length === 0 ? (
          <p className="no-movie">Aucun film trouvé 😢</p>
        ) : (
          movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        )}
      </div>
    </section>
  );
};

export default MoviesList;
