import React from "react";
import { useParams, Link } from "react-router-dom";
import MoviesData from "./MoviesData";
import "./MovieDetails.css";

const MovieDetails = () => {
  const { id } = useParams();
  const movie = MoviesData.find((m) => m.id === id);

  if (!movie) return <h2 className="not-found">Film introuvable</h2>;

  return (
    <div className="movie-details">
      <div className="details-card">
        <div className="poster">
          <img src={movie.image} alt={movie.title} />
          <span className="rating-badge">⭐ {movie.rating}</span>
        </div>
        <div className="info">
          <h1>{movie.title}</h1>
          <p>{movie.description}</p>
          <Link to="/" className="back-btn">
            ⬅ Retour à la liste
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
